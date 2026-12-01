#!/usr/bin/env node
/**
 * check-ads.mjs — is the AdSense inventory actually filling?
 *
 * The tag being correct is only half the story. The loader can sit in every
 * page, the publisher id can be right, the unit can render and request an ad
 * — and Google still serve nothing, because the account is not approved, the
 * consent message is not covering the visitor, or the request is being
 * refused for a policy reason.
 *
 * This asks the question the other way round. For each unit the site owns
 * it loads the page in a real browser, scrolls the unit into view the way a
 * reader would, waits for Google to answer, and reads back what it said:
 *
 *   data-ad-status="filled"     the unit got a creative
 *   data-ad-status="unfilled"   Google took the request and served nothing
 *
 * Every unit unfilled is what an unapproved site looks like from out here.
 *
 * The scroll matters. Google does not request an ad for a unit until the
 * unit is near the viewport, so a unit that sits far down a long page looks
 * exactly like a broken one until somebody scrolls to it.
 *
 * The publisher id and the slot ids are read out of src/data/adsense.ts, so
 * this file never has to be edited when a unit is replaced.
 *
 * Driven by bin/check-ads.sh, which finds a browser and starts it.
 *
 * Exit codes:
 *   0  every unit filled
 *   1  a unit is missing, unanswered or unfilled — the ads are not serving
 *   2  the check could not run (no browser, no network)
 */

import {spawn} from 'node:child_process';
import {readFileSync, mkdtempSync, readdirSync, existsSync, rmSync} from 'node:fs';
import {tmpdir, homedir} from 'node:os';
import {join} from 'node:path';

const REPO = process.cwd();
const BASE = (process.env.ADSENSE_BASE || 'https://pclegends.games').replace(/\/$/, '');
const UA =
  process.env.ADSENSE_UA ||
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';
const PORT = Number(process.env.ADSENSE_CDP_PORT || 0);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ── the ids, read from the one place they are written ─────────────────────
const adsenseSrc = readFileSync(join(REPO, 'src/data/adsense.ts'), 'utf8');
const client = (adsenseSrc.match(/^export const ADSENSE_CLIENT = '([^']*)';/m) || [])[1];
if (!client) {
  console.error('check-ads: no publisher id in src/data/adsense.ts');
  process.exit(2);
}
const slotId = (name) => {
  const m = adsenseSrc.match(new RegExp(`^  ${name}: '([0-9]*)',`, 'm'));
  return m ? m[1] : '';
};

// Each spot the site owns an ad unit in, and the page it lives on.
const PAGES = [
  {spot: 'home', path: '/'},
  {spot: 'catalogue', path: '/dos-games/'},
  {spot: 'gameInArticle', path: '/dos-games/tou-jin-zi/'},
];

// ── a browser to render with ───────────────────────────────────────────────
function findChrome() {
  if (process.env.ADSENSE_CHROME) {
    return existsSync(process.env.ADSENSE_CHROME) ? process.env.ADSENSE_CHROME : null;
  }
  const roots = [join(homedir(), '.cache/puppeteer/chrome-headless-shell'), join(homedir(), '.cache/puppeteer/chrome')];
  for (const root of roots) {
    if (!existsSync(root)) continue;
    for (const dir of readdirSync(root).sort().reverse()) {
      for (const candidate of [
        join(root, dir, 'chrome-headless-shell-linux64/chrome-headless-shell'),
        join(root, dir, 'chrome-linux64/chrome'),
        join(root, dir, 'chrome-linux/chrome'),
      ]) {
        if (existsSync(candidate)) return candidate;
      }
    }
  }
  for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome']) {
    const found = Bun_which(name);
    if (found) return found;
  }
  return null;
}

// A tiny `which`, so the script does not need a shell.
function Bun_which(name) {
  const dirs = (process.env.PATH || '').split(':');
  for (const dir of dirs) {
    const p = join(dir, name);
    if (existsSync(p)) return p;
  }
  return null;
}

const chrome = findChrome();
if (!chrome) {
  console.error('check-ads: no Chrome or Chromium found.');
  console.error('check-ads: install one, or point at it with ADSENSE_CHROME=/path/to/chrome');
  process.exit(2);
}

// ── start the browser ──────────────────────────────────────────────────────
const profile = mkdtempSync(join(tmpdir(), 'check-ads-'));
const child = spawn(
  chrome,
  [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + profile,
    '--window-size=1280,900',
    '--user-agent=' + UA,
    'about:blank',
  ],
  {stdio: 'ignore'},
);

function cleanup() {
  try {
    child.kill('SIGTERM');
  } catch {}
  try {
    rmSync(profile, {recursive: true, force: true});
  } catch {}
}
process.on('exit', cleanup);

// Wait for the debugging port to appear.
let wsUrl = null;
for (let i = 0; i < 60 && !wsUrl; i++) {
  await sleep(250);
  try {
    const portFile = join(profile, 'DevToolsActivePort');
    if (!existsSync(portFile)) continue;
    const port = readFileSync(portFile, 'utf8').split('\n')[0].trim();
    if (!port) continue;
    const ver = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
    wsUrl = ver.webSocketDebuggerUrl;
  } catch {
    /* not up yet */
  }
}
if (!wsUrl) {
  console.error('check-ads: the browser never came up');
  process.exit(2);
}

// ── a very small CDP client ────────────────────────────────────────────────
const ws = new WebSocket(wsUrl);
let nextId = 0;
const pending = new Map();
let session = null;
const requests = [];

ws.addEventListener('message', (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  } else if (msg.method === 'Network.requestWillBeSent') {
    requests.push(msg.params?.request?.url || '');
  }
});
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve);
  ws.addEventListener('error', reject);
});

const send = (method, params = {}, sessionId = session) =>
  new Promise((resolve) => {
    const id = ++nextId;
    pending.set(id, resolve);
    ws.send(JSON.stringify({id, method, params, ...(sessionId ? {sessionId} : {})}));
  });

const target = await send('Target.createTarget', {url: 'about:blank'});
const attached = await send('Target.attachToTarget', {targetId: target.result.targetId, flatten: true});
session = attached.result.sessionId;
await send('Runtime.enable', {}, session);
await send('Network.enable', {}, session);
await send('Page.enable', {}, session);

const evaluate = async (expression) => {
  const r = await send('Runtime.evaluate', {expression, returnByValue: true}, session);
  if (r.result?.exceptionDetails) return null;
  return r.result?.result?.value;
};

// ── the check itself ───────────────────────────────────────────────────────
async function check({spot, path, slot}) {
  const url = BASE + path;
  requests.length = 0;

  await send('Page.navigate', {url}, session);

  // Wait for the unit to appear at all — it is rendered in the browser only.
  let seen = false;
  for (let i = 0; i < 40 && !seen; i++) {
    await sleep(500);
    seen = await evaluate(
      `!!document.querySelector('ins[data-ad-slot="${slot}"]')`,
    );
  }
  if (!seen) {
    return {spot, url, verdict: 'missing', detail: `unit ${slot} never appeared on the page`};
  }

  // Scroll it into view, the way a reader would, and let Google answer.
  await evaluate(
    `document.querySelector('ins[data-ad-slot="${slot}"]')?.scrollIntoView({block:'center'})`,
  );

  let status = null;
  let asked = false;
  for (let i = 0; i < 40; i++) {
    await sleep(500);
    status = await evaluate(
      `document.querySelector('ins[data-ad-slot="${slot}"]')?.getAttribute('data-ad-status') ?? null`,
    );
    asked = requests.some((u) => u.includes('slotname=' + slot));
    if (status) break;
  }

  const place = await evaluate(`(() => {
    const ins = document.querySelector('ins[data-ad-slot="${slot}"]');
    if (!ins) return null;
    const r = ins.getBoundingClientRect();
    return {top: Math.round(r.top + window.scrollY), docHeight: document.body.scrollHeight};
  })()`);

  if (status === 'filled') {
    return {spot, url, verdict: 'filled', detail: `unit ${slot} filled`, asked, place};
  }
  if (status === 'unfilled') {
    return {spot, url, verdict: 'unfilled', detail: `unit ${slot} unfilled — Google took the request and served nothing`, asked, place};
  }
  if (!asked) {
    return {
      spot,
      url,
      verdict: 'no-request',
      detail: `unit ${slot} rendered but Google never requested an ad for it`,
      asked,
      place,
    };
  }
  return {
    spot,
    url,
    verdict: 'no-status',
    detail: `unit ${slot} was requested but Google left no status on it`,
    asked,
    place,
  };
}

console.log(`check-ads: ${BASE}`);
console.log(`check-ads: publisher ${client}`);
console.log();

let failed = 0;
const results = [];

for (const {spot, path} of PAGES) {
  const slot = slotId(spot);
  if (!slot) {
    console.log(`  ${spot}: no slot id in src/data/adsense.ts — skipped`);
    continue;
  }
  const result = await check({spot, path, slot});
  results.push(result);
  if (result.verdict === 'filled') {
    console.log(`  ${spot}: ${result.detail}`);
  } else {
    failed = 1;
    console.log(`  ${spot}: ${result.detail} — FAILED`);
    if (result.place) {
      console.log(
        `      (the unit sits ${result.place.top.toLocaleString('en-US')}px down a ` +
          `${result.place.docHeight.toLocaleString('en-US')}px page — ` +
          'Google only asks for an ad once the unit is near the viewport)',
      );
    }
  }
}

console.log();
if (failed) {
  console.log('check-ads: the units are not filling.');
  console.log();
  console.log('  The code on the site is doing its part — the loader is served, the');
  console.log('  units render, and Google is answering the request with nothing.');
  console.log('  That is an account-side answer, so look in the AdSense console at:');
  console.log('    • Sites            → the status next to pclegends.games (under review?)');
  console.log('    • Ads → Overview   → the "Ad status" panel names the reason');
  console.log('    • Privacy & messaging → the European regulations message, published');
  console.log('      and assigned to this site (Policy center → "No CMP")');
  console.log('    • Account          → any policy notice, and Google\'s review email');
  process.exit(1);
}

console.log('check-ads: every unit is filling.');
process.exit(0);
