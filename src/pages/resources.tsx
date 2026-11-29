import React, {useEffect} from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useCopy, useLocale} from '../hooks/useCopy';
import styles from './about.module.css';

/**
 * The old /resources/ URL.
 *
 * That page is the playground now, so this route exists for one reason: to
 * catch anyone still holding the old address — a bookmark, a link in a post
 * somewhere, a search engine's index — and send them to the new one.
 *
 * The redirect that does this properly is Cloudflare's: a 301 is the right
 * answer for an address that has moved, and the rule belongs on the Worker
 * rather than in the page. This stub is what stands in for it, so it has to
 * stand in properly: it asks not to be indexed, it is kept out of the
 * sitemap, and — because a shared old link is fetched by bots that ignore
 * `noindex` — the card it shows is the playground's, not its own.
 */
export default function ResourcesMoved(): React.JSX.Element {
  const copy = useCopy();
  const locale = useLocale();
  const {siteConfig} = useDocusaurusContext();
  const moved = copy.moved;

  // The playground of the locale the reader is already in: a Chinese reader
  // who followed an old Chinese link should land on the Chinese page.
  const target = locale === 'zh-CN' ? '/zh-CN/playground/' : '/playground/';

  // The meta refresh below carries the reader too; this gets them there
  // before the page has even painted.
  useEffect(() => {
    window.location.replace(target);
  }, [target]);

  return (
    <Layout title={moved.title} description={moved.body}>
      <Head>
        {/* The address this page now stands for. */}
        <link rel="canonical" href={`https://pclegends.games${target}`} />
        <meta httpEquiv="refresh" content={`0; url=${target}`} />
        <meta name="robots" content="noindex, follow" />
        {/* The card a shared old link should show: the playground's own. */}
        <meta property="og:url" content={`https://pclegends.games${target}`} />
        <meta property="og:title" content={`${copy.playground.title} | ${siteConfig.title}`} />
        <meta property="og:description" content={copy.playground.description} />
      </Head>
      <main className={styles.page}>
        <header className={styles.hero}>
          <p className={styles.docline}>
            <span className={styles.docTag}>DOC PCL-003</span>
            <span>{moved.eyebrow}</span>
          </p>
          <h1 className={styles.title}>{moved.heading}</h1>
          <p className={styles.lead}>{moved.body}</p>
          <p className={styles.para}>
            <a className={`${styles.btn} ${styles.btnPrimary}`} href={target}>
              {moved.cta} ↗
            </a>
          </p>
        </header>
      </main>
    </Layout>
  );
}
