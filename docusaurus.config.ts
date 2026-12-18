import { themes as prismThemes } from 'prism-react-renderer';
import type {Config, DocusaurusConfig, RouteConfig} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {readFileSync} from 'node:fs';
import {flattenRoutes} from '@docusaurus/utils';
import type {SitemapItem} from '@docusaurus/plugin-sitemap/lib/types';
import {ADSENSE_ENABLED, ADSENSE_HEAD_TAG, ADSENSE_META_TAG} from './src/data/adsense';
import {ALGOLIA, ALGOLIA_ENABLED} from './src/data/algolia';
import {GA_ENABLED, GA_HEAD_TAGS} from './src/data/analytics';
import {DOS_GAME_UPDATED} from './src/data/dos-games-updated';
import {DOS_SOFTWARE_UPDATED} from './src/data/dos-software-updated';

/**
 * PC Legends — the DOS games archive, on its own domain.
 *
 * This site is games only. The blog and the WhereQ Atlas stay on
 * whereq.github.io; the 1 898 game pages live here, with the comment
 * threads and the advertising.
 *
 * The domain is served by Cloudflare Workers Static Assets. The Worker
 * (project `pclegends-games`) is connected to this repository: every push to
 * `main` builds the site and deploys it, so a release is the whole thing.
 */
/**
 * Google Analytics and the privacy policy move together.
 *
 * Both policies name Google Analytics while the measurement ID is set, and
 * neither may name it while it is not. Anything else stops the build, so the
 * site can never collect what its policy does not admit to — or claim a
 * collection it no longer makes. See src/data/analytics.ts.
 */
function checkAnalyticsInStep(): void {
  const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
  const policies = [
    'src/pages/privacy.mdx',
    'i18n/zh-CN/docusaurus-plugin-content-pages/privacy.mdx',
  ];
  const problems: string[] = [];
  for (const path of policies) {
    const names = /Google Analytics/.test(read(path));
    if (GA_ENABLED && !names) {
      problems.push(`${path} does not name Google Analytics, but analytics is on`);
    }
    if (!GA_ENABLED && names) {
      problems.push(`${path} names Google Analytics, but analytics is off`);
    }
  }
  if (problems.length > 0) {
    throw new Error(`Google Analytics is out of step:\n  - ${problems.join('\n  - ')}`);
  }
}

async function createConfig(): Promise<Config> {
  checkAnalyticsInStep();
  return {
    title: 'PC Legends',
    tagline: 'The DOS games archive — every game, with the facts read out of the bundle',
    favicon: 'img/favicon-32x32.png',

    // The canonical origin. Every canonical tag, the sitemap and the feed
    // URLs are built from this — it must be the custom domain, not the
    // github.io fallback.
    url: 'https://pclegends.games',
    baseUrl: '/',

    // The site is served from directory indexes, so the URL that answers with
    // a 200 is the one with the trailing slash: /about redirects to /about/.
    // Without this, the canonical tag, the hreflang alternates and the
    // sitemap all name the slash-less form — a URL that only ever redirects.
    // Search engines follow the redirect, but the canonical should name the
    // page that is actually served, or every one of the 1 900+ URLs carries a
    // redirect hop that the crawler has to resolve before it can rank it.
    trailingSlash: true,

    // The fonts the terminal redesign is built on: IBM Plex Sans (body),
    // IBM Plex Mono (labels and codes), IBM Plex Sans Condensed (headings)
    // and VT323 (the stat numbers, the logo mark and the CRT readout). They
    // are server-rendered so the page paints in them without a flash.
    //
    // Google's AdSense loader is in the served HTML of every page too, so the
    // reviewer finds the ad code. Consent is Google's own message — see
    // src/data/adsense.ts. With no publisher ID there is no script at all.
    // The meta tag is the account marker AdSense asks for; the script is the
    // loader. All of these are server-rendered, in the page as it is served.
    headTags: [
      {
        tagName: 'link',
        attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'},
      },
      {
        tagName: 'link',
        attributes: {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossOrigin: 'anonymous',
        },
      },
      {
        tagName: 'link',
        attributes: {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Sans+Condensed:wght@600;700&family=VT323&display=swap',
        },
      },
      // Google's European regulations message is only eligible to show on the
      // web if the page shares the Referrer header on cross-origin requests.
      // The browser default already is strict-origin-when-cross-origin, but
      // the message needs it stated rather than assumed, so it is stated.
      {
        tagName: 'meta',
        attributes: {
          name: 'referrer-policy',
          content: 'strict-origin-when-cross-origin',
        },
      },
      // Google Analytics: the consent defaults and the config, then the
      // loader — ahead of the ad code, so the consent state is set before any
      // Google tag reads it. Nothing at all while the ID is empty; see
      // src/data/analytics.ts.
      ...(GA_ENABLED ? GA_HEAD_TAGS : []),
      ...(ADSENSE_ENABLED ? [ADSENSE_META_TAG, ADSENSE_HEAD_TAG] : []),
    ],

    organizationName: 'whereq',
    projectName: 'pclegends.games',

    onBrokenLinks: 'warn',
    onBrokenMarkdownLinks: 'warn',

    markdown: {
      format: 'detect',
      hooks: {
        onBrokenMarkdownImages: 'ignore',
      },
    },

    // Two languages. The archive is Chinese — the bundles are filed under
    // their Chinese titles — but the games themselves are the Western ones
    // most readers are looking for, so the English locale shows the
    // original English title of each game with the Chinese name under it,
    // and the Chinese locale shows the Chinese name with the English one
    // under it.
    i18n: {
      defaultLocale: 'en',
      locales: ['en', 'zh-CN'],
      localeConfigs: {
        en: {label: 'English', direction: 'ltr', htmlLang: 'en'},
        'zh-CN': {label: '简体中文', direction: 'ltr', htmlLang: 'zh-CN'},
      },
    },

    presets: [
      [
        'classic',
        {
          // No blog here — that lives on the docs hub.
          //
          // The docs plugin holds the site's small guide — two pages that
          // explain how a game page is put together and where the bundles
          // come from. It also has to be on: the search bar reaches for the
          // docs plugin's context on every page, so without it the whole
          // site fails to render.
          docs: {
            routeBasePath: 'guide',
            sidebarPath: false,
          },
          blog: false,
          pages: {},
          // ── the sitemap ─────────────────────────────────────────
          //
          // `lastmod` says when a page's content last changed, so a crawler
          // can tell a page that never moves from one that does. Google only
          // trusts the value if it is accurate, and it decides how often the
          // page is crawled, so it has to mean something.
          //
          // The 1 898 game pages carry the day their own module last
          // changed, read out of `src/data/dos-games-updated.ts` — the
          // generator keeps that table, and it is honest by construction: a
          // module that comes out byte for byte the same keeps the date it
          // had. The static pages ask the version control for the day their
          // source last changed.
          sitemap: {
            // Google ignores both of these — the plugin's own notes say so —
            // so they are left out rather than written as noise.
            changefreq: null,
            priority: null,
            // The search page is the theme's fallback, and it carries a
            // noindex: listing it asks Google for a page the site then
            // tells it not to take. The plugin drops the site's own noindex
            // routes — the /resources/ stub — because they carry the
            // metadata, but the theme's search page does not, so it is
            // named here. Both locales' routes are matched.
            ignorePatterns: ['**/search/**'],
            createSitemapItems: async (params) => {
              const {routes, siteConfig, defaultCreateSitemapItems} = params;
              const items: SitemapItem[] = await defaultCreateSitemapItems({
                routes,
                siteConfig,
              });
              return Promise.all(
                items.map(async (item) => {
                  const page = gameSlugFrom(item.url, siteConfig);
                  if (page) {
                    const table =
                      page.section === 'dos-software' ? DOS_SOFTWARE_UPDATED : DOS_GAME_UPDATED;
                    const updated = table[page.slug];
                    return updated ? {...item, lastmod: updated} : item;
                  }
                  const lastmod = await lastmodOfRoute(
                    item.url,
                    routes,
                    siteConfig,
                  );
                  return lastmod ? {...item, lastmod} : item;
                }),
              );
            },
          },
          theme: {
            customCss: './src/css/custom.css',
          },
        } satisfies Preset.Options,
      ],
    ],

    // Search is Algolia DocSearch, hosted. The old offline plugin built a
    // ~30 MB index per locale and shipped it to the browser — over the 25 MB
    // per-file limit a static host like Cloudflare enforces. Algolia holds the
    // index and crawls the deployed site; the site ships only the small config
    // in src/data/algolia.ts. No local plugin, so no plugins to register here.
    plugins: [],

    themeConfig: {
      // The Algolia DocSearch bar — present only once credentials are set
      // (src/data/algolia.ts). contextualSearch filters results to the active
      // locale automatically.
      ...(ALGOLIA_ENABLED
        ? {
            algolia: {
              appId: ALGOLIA.appId,
              apiKey: ALGOLIA.apiKey,
              indexName: ALGOLIA.indexName,
              // Off: the index is built from the game catalogue (one record per
              // game, both names searchable), not crawled per-locale, so it
              // carries no docusaurus_tag facet to filter on. Results come back
              // for every query instead of being filtered out.
              contextualSearch: false,
            },
          }
        : {}),
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      image: 'img/pc-legends-card.png',
      metadata: [
        {
          name: 'keywords',
          content: 'dos games, dos archive, retro games, ms-dos, emulator, game download',
        },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      navbar: {
        title: 'PC Legends',
        logo: {
          alt: 'WhereQ Logo',
          src: 'img/whereq-logo.png',
          srcDark: 'img/whereq-logo.png',
        },
        items: [
          { to: '/dos-games', label: 'Catalogue', position: 'left' },
          { to: '/played', label: 'Played through', position: 'left' },
          { to: '/dos-software', label: 'Software', position: 'left' },
          { to: '/playground', label: 'Playground', position: 'left' },
          { to: '/guide/reading-a-page', label: 'Guide', position: 'left' },
          { to: '/about', label: 'About', position: 'left' },
          { to: '/contact', label: 'Contact', position: 'left' },
          { to: '/privacy', label: 'Privacy', position: 'left' },
          {
            // The one call to action in the bar: the way to support the
            // archive. Styled as an amber outline button (custom.css).
            to: '/support',
            label: '☕ Support',
            position: 'right',
            className: 'navbar-support',
          },
          {
            // The language switch: two buttons, EN and 中, with the one
            // being read lit. A dropdown with two entries in it costs a
            // click to say what a pair of buttons says at a glance.
            type: 'custom-localeSwitch',
            position: 'right',
            className: 'locale-switch',
          },
          {
            href: 'https://github.com/whereq/whereq-dosbox',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'GitHub repository',
          },
        ],
        hideOnScroll: false,
        style: 'dark',
      },
      footer: {
        style: 'dark',
        // No link columns: the navbar already carries the catalogue, the
        // played-through shelf, the guide, About and Privacy, and a footer
        // that repeats them is twice the height for nothing. The docs hub's
        // footer is a single line, and this one is the same.
        links: [],
        copyright:
          'Copyright © 2026 WhereQ Inc. · <a href="/whats-new/">What’s New</a> · <a href="/privacy/">Privacy Policy</a> · <a href="/support/">☕ Support the archive</a>',
      },
      prism: {
        theme: prismThemes.vsDark,
        darkTheme: prismThemes.vsDark,
        additionalLanguages: [
          'bash', 'python', 'typescript', 'javascript', 'json', 'yaml',
          'batch', 'powershell',
        ],
        defaultLanguage: 'text',
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
    } satisfies Preset.ThemeConfig,
  };
}

/**
 * The section and slug a URL is about, when it is a game or software page.
 *
 * The Chinese tree is served under `/zh-CN/`, so the locale prefix in front
 * of `dos-games` is optional here.
 */
function gameSlugFrom(
  url: string,
  siteConfig: DocusaurusConfig,
): {section: string; slug: string} | undefined {
  const path = url.slice(siteConfig.url.length);
  const match = /^\/(?:[^/]+\/)?(dos-games|dos-software)\/([^/]+)\/?$/.exec(path);
  return match ? {section: match[1], slug: match[2]} : undefined;
}

/**
 * The day a page's own source last changed, for the pages the game table
 * does not cover.
 *
 * The version control has the answer, but a build does not always carry the
 * history with it — a shallow checkout, or a build from an archive with no
 * repository at all. So a failure here is not an error: the page goes into
 * the sitemap without a date, which is what the sitemap did before this.
 */
async function lastmodOfRoute(
  url: string,
  routes: RouteConfig[],
  siteConfig: DocusaurusConfig,
): Promise<string | undefined> {
  // The route paths carry a trailing slash when the site is built with one
  // (`trailingSlash: true`), and the URL in the sitemap carries it either
  // way, so both sides are compared without it.
  const path = url.slice(siteConfig.url.length).replace(/\/$/, '');
  // The guide's pages are nested under their section, so the list has to be
  // flattened before a path can be found in it — the same thing the sitemap
  // plugin does with the routes it is given.
  const route = flattenRoutes(routes).find(
    (candidate) => candidate.path.replace(/\/$/, '') === path,
  );
  const source = route?.metadata?.sourceFilePath;
  if (!source) {
    return undefined;
  }
  try {
    const info =
      await siteConfig.future.experimental_vcs.getFileLastUpdateInfo(source);
    return info?.timestamp
      ? new Date(info.timestamp).toISOString().slice(0, 10)
      : undefined;
  } catch {
    return undefined;
  }
}

export default createConfig();
