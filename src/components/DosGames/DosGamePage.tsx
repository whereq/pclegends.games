import React from 'react';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {AtlasEntry} from '../../data/atlas-types';
import AtlasBlocks from '../Atlas/AtlasBlocks';
import AdSlot from '../AdSlot';
import GiscusComments from '../GiscusComments';
import {adosPlayLink} from '../../data/ados';
import {useCopy, useIsChinese, useLocale} from '../../hooks/useCopy';
import {gameNames} from './game-names';
import styles from './game.module.css';

/**
 * The pages that name something outside this site. The Atlas ids the pages
 * carried over still point at the docs hub, where the Universe lives.
 */
const EXTERNAL_ENTRIES: Record<string, {label: string; href: string}> = {
  'whereq-dosbox': {
    label: 'WhereQ-DOSBox — the emulator these games run on',
    href: 'https://whereq.github.io/atlas/universe/whereq-dosbox',
  },
};

/** The entry point hides in the facts as a value like `LR.COM`. */
function entryPoint(facts: {label: string; value: string}[]): string | null {
  const hit = facts.find((f) => /\.(exe|com|bat)$/i.test(f.value.trim()));
  return hit ? hit.value.trim() : null;
}

/**
 * One game in the DOS games archive — the terminal redesign.
 *
 * A breadcrumb, a header with the role and category as machine badges, a CRT
 * figure that spells out the route in, a spec sheet read from the bundle, the
 * numbered sections, the A-DOS panel, a way to write in and the comment
 * thread. The same shape whether the page
 * was generated or written by hand, and in either language.
 */
export default function DosGamePage({
  entry,
  entryZh,
}: {
  entry: AtlasEntry;
  entryZh?: AtlasEntry;
}): React.JSX.Element {
  const siteCopy = useCopy();
  const chinese = useIsChinese();
  const locale = useLocale();

  const page = React.useMemo(() => {
    const base = chinese && entryZh ? entryZh : entry;
    if (!chinese) {
      return base;
    }
    return {
      ...base,
      role: base.roleZh ?? base.role,
      tagline: base.taglineZh ?? base.tagline,
      summary: base.summaryZh ?? base.summary,
      sections: base.sectionsZh ?? base.sections,
      facts: base.factsZh ?? base.facts ?? [],
    };
  }, [entry, entryZh, chinese]);

  // A program's page shares a game's copy except where the wording is about
  // playing (the A-DOS panel) or names the bundle a game's (the Chinese 游戏包).
  const copy = React.useMemo(() => {
    if (page.collection !== 'dos-software') {
      return siteCopy;
    }
    const {ados, ...rest} = siteCopy.softwarePage;
    return {...siteCopy, game: {...siteCopy.game, ...rest, ados: {...siteCopy.game.ados, ...ados}}};
  }, [siteCopy, page.collection]);

  const names = gameNames(page.name, page.nameEn, chinese);
  const name = names.primary;
  const altName = names.secondary;

  const notice =
    page.notice ??
    (chinese ? entry.noticeZh : undefined) ??
    entry.notice ?? {title: copy.game.noticeTitle, text: copy.game.noticeText};

  const sections = page.sections;
  const facts = page.facts ?? [];
  const entry0 = entryPoint(facts);
  const wiki = chinese ? (page.wikiZh ?? page.wiki) : page.wiki;

  const seeAlso = (page.related ?? [])
    .map((id) => EXTERNAL_ENTRIES[id])
    .filter((item): item is {label: string; href: string} => Boolean(item));

  // Structured data (schema.org), so a search engine reads the page as a game
  // with a place in the catalogue, not just text. Absolute, locale-aware URLs;
  // the year is lifted out of the tagline ("MS-DOS · 1996 — …") when present.
  // A page lives in the catalogue of its own collection: the games, or the
  // software section.
  const section = page.collection === 'dos-software' ? '/dos-software/' : '/dos-games/';
  const canonical = useBaseUrl(`${section}${page.id}/`, {absolute: true});
  const catalogueUrl = useBaseUrl(section, {absolute: true});
  const homeUrl = useBaseUrl('/', {absolute: true});
  const imageUrl = useBaseUrl('/img/pc-legends-card.png', {absolute: true});
  const year = page.tagline.match(/\b(19|20)\d{2}\b/)?.[0];
  // The real category (e.g. "Simulation · Sports") already rides along as the
  // "Type" fact the generator writes into the module — so genre comes free,
  // with no need to pull the whole catalogue index into a game page. Falls
  // back to the generic role when a game has no category.
  const typeFact = facts.find((f) => f.label === copy.game.type);
  const genres = (typeFact?.value ?? '')
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...(section === '/dos-software/'
          ? {
              '@type': 'SoftwareApplication',
              applicationCategory: genres.length > 0 ? genres.join(', ') : 'Utilities',
            }
          : {
              '@type': 'VideoGame',
              applicationCategory: 'Game',
              gamePlatform: 'DOS',
              genre: genres.length > 0 ? genres : page.role,
            }),
        name,
        ...(altName ? {alternateName: altName} : {}),
        description: page.summary,
        url: canonical,
        image: imageUrl,
        operatingSystem: 'MS-DOS',
        inLanguage: locale,
        ...(year ? {datePublished: year} : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'PC Legends', item: homeUrl},
          {'@type': 'ListItem', position: 2, name: copy.game.wholeCatalogue, item: catalogueUrl},
          {'@type': 'ListItem', position: 3, name, item: canonical},
        ],
      },
    ],
  };

  return (
    <Layout
      title={name}
      description={`${name} — a DOS game in the PC Legends archive: the download, the setup in WhereQ-DOSBox, and what is known about how to play it.`}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>
      <main className={styles.page}>
        {/* ── Breadcrumb ───────────────────────────────────── */}
        <nav className={styles.crumb} aria-label="Breadcrumb">
          <span className={styles.crumbPrompt}>C:\PCLEGENDS</span>
          <span className={styles.crumbSep}>\</span>
          <Link to={section}>CATALOGUE</Link>
          <span className={styles.crumbSep}>\</span>
          <span className={styles.crumbHere}>{page.id.toUpperCase()}</span>
        </nav>

        {/* ── Header ───────────────────────────────────────── */}
        <header className={styles.header}>
          <div className={styles.headMain}>
            <div className={styles.badges}>
              <span className={styles.badge}>{page.role}</span>
              {wiki && (
                <a className={styles.badgeLink} href={wiki.url} target="_blank" rel="noopener noreferrer">
                  {copy.game.wikipedia} ↗
                </a>
              )}
            </div>
            <h1 className={styles.name}>{name}</h1>
            {altName && <p className={styles.altName}>{altName}</p>}
            <p className={styles.tagline}>{page.tagline}</p>
            {page.nameEn && (
              <p className={styles.origin}>
                {page.nameEnSource === 'published'
                  ? copy.common.englishTitlePublished
                  : entry.nameEnSource === 'bundle'
                    ? copy.common.englishTitleBundle
                    : copy.common.englishTitleKnown}
              </p>
            )}
            <div className={styles.actions}>
              <a
                className={`${styles.btn} ${styles.btnPrimary}`}
                href={page.url}
                target="_blank"
                rel="noopener noreferrer">
                ↓ {copy.game.download}
              </a>
              <a
                className={`${styles.btn} ${styles.btnAdos}`}
                href={adosPlayLink(page.id, 'game-header')}
                target="_blank"
                rel="noopener noreferrer">
                ▶ {copy.game.ados.headerButton}
              </a>
              <Link className={`${styles.btn} ${styles.btnGhost}`} to={section}>
                {copy.game.wholeCatalogue}
              </Link>
              <Link className={`${styles.btn} ${styles.btnGhost}`} to="/played/">
                {copy.game.playedThrough}
              </Link>
            </div>
          </div>

          {/* CRT — the route in, as the bundle's shape implies it. */}
          <figure className={styles.crtFigure}>
            <div className={styles.crtBezel}>
              <div className={styles.crtScreen} aria-hidden="true">
                <div className={styles.crtDim}>WhereQ-DOSBox</div>
                <div className={styles.crtDim}>──────────────────────</div>
                <div>Z:\&gt; IMPORT {page.id}.zip</div>
                {entry0 && <div className={styles.crtInk}>C:\&gt; {entry0}</div>}
                <div className={styles.crtInk}>C:\&gt; <span className={styles.crtCursor}>&nbsp;</span></div>
                <div className={styles.crtPlate}>
                  <span>PCL-CRT 14"</span>
                  <span className={styles.crtPower}><span className={styles.crtLed} aria-hidden="true" />READY</span>
                </div>
              </div>
            </div>
            <figcaption className={styles.crtCaption}>
              {copy.game.crtCaption}
            </figcaption>
          </figure>
        </header>

        {notice && (
          <aside className={styles.notice}>
            <div className={styles.noticeTab}>
              <span className={styles.noticeKicker}>NOTICE</span>
              <span className={styles.noticeTitle}>{notice.title}</span>
            </div>
            <p className={styles.noticeText}>{notice.text}</p>
          </aside>
        )}

        {/* ── Spec sheet ───────────────────────────────────── */}
        <section className={styles.spec}>
          <p className={styles.specHead}>{copy.game.atAGlance(name).toUpperCase()}</p>
          <dl className={styles.specGrid}>
            {page.nameEn && (
              <div className={styles.specRow}>
                <dt>{copy.game.originalTitle}</dt>
                <dd>{page.nameEn}</dd>
              </div>
            )}
            {facts.map((fact) => (
              <div className={styles.specRow} key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── Sections (numbered) ──────────────────────────── */}
        <div className={styles.body}>
          {sections.map((section, index) => (
            <section className={styles.section} key={section.title} id={`s${index + 1}`}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>{index + 1}.0</span>
                {section.title}
              </h2>
              <div className={styles.sectionBody}>
                <AtlasBlocks blocks={section.blocks} />
              </div>
            </section>
          ))}

          {seeAlso.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>+</span>
                {copy.game.seeAlso}
              </h2>
              <ul className={styles.linkList}>
                {seeAlso.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ── More like this — neighbours in the game's own category ── */}
          {page.similar && page.similar.length > 0 && (
            <section className={styles.section} id="similar">
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>≈</span>
                {copy.game.related}
              </h2>
              <ul className={styles.relatedList}>
                {page.similar.map((game) => {
                  const names = gameNames(game.name, game.nameEn, chinese);
                  return (
                    <li key={game.id}>
                      <Link className={styles.relatedLink} to={`${section}${game.id}/`}>
                        <span className={styles.relatedName}>{names.primary}</span>
                        {names.secondary && (
                          <span className={styles.relatedSub}>{names.secondary}</span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* ── A-DOS — the player this page's bundle goes into ── */}
          <aside className={styles.ados}>
            <img className={styles.adosMark} src="/img/a-dos-mark.png" alt="A-DOS" width={56} height={56} />
            <div className={styles.adosBody}>
              <p className={styles.adosKicker}>{copy.game.ados.kicker}</p>
              <h2 className={styles.adosTitle}>{copy.game.ados.title(name)}</h2>
              <p className={styles.adosText}>{copy.game.ados.text}</p>
              <a
                className={`${styles.btn} ${styles.btnPrimary}`}
                href={adosPlayLink(page.id, 'game-panel')}
                target="_blank"
                rel="noopener noreferrer">
                ▶ {copy.game.ados.button}
              </a>
            </div>
          </aside>

          {/* ── Support the archive — leads to /support ── */}
          <aside className={styles.support}>
            <div className={styles.supportBody}>
              <p className={styles.adosKicker}>{copy.game.support.kicker}</p>
              <p className={styles.supportText}>{copy.game.support.text}</p>
            </div>
            <Link className={`${styles.btn} ${styles.btnAdos}`} to="/support/">
              {copy.game.support.button}
            </Link>
          </aside>

          <AdSlot name="gameInArticle" format="in-article" />

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionNum}>@</span>
              {copy.common.contactTitle}
            </h2>
            <p className={styles.contactText}>{copy.common.contactText}</p>
            <a className={styles.contactLink} href={`mailto:${copy.common.contactEmail}`}>
              {copy.common.contactEmail}
            </a>
          </section>

          <section className={styles.section} id="comments">
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionNum}>★</span>
              {copy.common.comments}
            </h2>
            <p className={styles.contactText}>{copy.game.commentsPrompt}</p>
            <GiscusComments />
          </section>
        </div>
      </main>
    </Layout>
  );
}
