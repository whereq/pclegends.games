/**
 * Google Analytics 4 — how many people read the site, and from where.
 *
 * Every ad network the site may apply to asks for its traffic, and Mediavine's
 * Journey asks for a connected GA4 property outright. Before this the site
 * ran no analytics at all, so there was no number to give.
 *
 * Turning it on is one step: create a GA4 property and a **web data stream**
 * for `https://pclegends.games` in the Analytics console, and paste the
 * stream's measurement ID below. It looks like `G-XXXXXXXXXX`. An empty ID
 * means no analytics: no script, no cookie, nothing in the served HTML.
 *
 * **The privacy policy moves with the ID.** Both policies (English and
 * Chinese) have to name Google Analytics while it is on, and must not while
 * it is off. `checkAnalyticsInStep()` in `docusaurus.config.ts` stops the
 * build when they disagree, so the two cannot ship out of step.
 *
 * **Consent.** Google Consent Mode v2 is set before the tag loads. In the
 * EEA, the UK and Switzerland every storage type starts as *denied*: the tag
 * sets no cookie there and sends only cookieless pings, until Google's own
 * consent message (the European regulations message in the AdSense console,
 * a Google-certified CMP) records a choice and updates the state. Elsewhere
 * analytics storage is granted by default. We keep no copy of the choice.
 *
 * **Page views on client-side navigation.** Docusaurus changes pages with the
 * History API, without a reload. GA4's *enhanced measurement* counts those
 * ("Page changes based on browser history events", on by default in a new
 * web stream), so the config below sends the first view and GA4 counts the
 * rest — leave that setting on in the stream.
 */

/** The web stream's measurement ID. Empty means "no analytics". */
export const GA_MEASUREMENT_ID = 'G-TZVYYEG183';

/** True once a real measurement ID is in place. */
export const GA_ENABLED = /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID);

/**
 * Where consent is asked before anything is stored: the EEA (the EU 27 plus
 * Iceland, Liechtenstein and Norway), the UK and Switzerland — the same
 * regions Google's European regulations message covers.
 */
const CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
  'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK',
  'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
];

/**
 * The inline bootstrap: the dataLayer, the consent defaults, and the config.
 * It has to run before gtag.js, so it comes first in the head.
 */
const GA_BOOTSTRAP = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  analytics_storage: 'denied', wait_for_update: 500,
  region: ${JSON.stringify(CONSENT_REGIONS)}
});
gtag('consent', 'default', {
  ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted',
  analytics_storage: 'granted'
});
gtag('js', new Date());
gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)}, {anonymize_ip: true});`;

/**
 * The head tags, server-rendered into every page: the bootstrap first, then
 * Google's loader.
 */
export const GA_HEAD_TAGS = [
  // Docusaurus requires an attributes object on every head tag.
  {tagName: 'script', attributes: {}, innerHTML: GA_BOOTSTRAP},
  {
    tagName: 'script',
    attributes: {
      src:
        'https://www.googletagmanager.com/gtag/js?id=' +
        encodeURIComponent(GA_MEASUREMENT_ID),
      async: 'async',
    },
  },
];
