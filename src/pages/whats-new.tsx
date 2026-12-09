import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useCopy} from '../hooks/useCopy';
import styles from './about.module.css';
import list from './whats-new.module.css';

/**
 * What's new on this site: the site's own history, newest first.
 *
 * The entries are written by hand, in `src/data/site-copy.ts`, both
 * languages. They are the one thing the version control knows and a build
 * does not always carry: the Cloudflare checkout can be shallow, or an
 * archive with no repository at all.
 *
 * The page borrows the About stylesheet for its chrome — the hero, the
 * docline, the notice — and keeps its own file for the timeline.
 */
export default function WhatsNew(): React.JSX.Element {
  const copy = useCopy();
  const {whatsNew} = copy;

  return (
    <Layout title={whatsNew.title} description={whatsNew.description}>
      <main className={styles.page}>
        <header className={styles.hero}>
          <p className={styles.docline}>
            <span className={styles.docTag}>DOC PCL-006</span>
            <span>{whatsNew.eyebrow}</span>
          </p>
          <h1 className={styles.title}>{whatsNew.heading}</h1>
          <p className={styles.lead}>{whatsNew.lead}</p>
        </header>

        <section className={list.entries}>
          {whatsNew.entries.map((entry) => (
            <article className={list.entry} key={`${entry.date}-${entry.title}`}>
              <p className={list.date}>
                <time dateTime={entry.date}>{entry.dateLabel}</time>
              </p>
              <div className={list.entryMain}>
                <h2 className={list.entryTitle}>{entry.title}</h2>
                <p className={list.entryBody}>{entry.body}</p>
                {entry.link ? (
                  <Link className={list.entryLink} to={entry.link.href}>
                    {entry.link.label} <span aria-hidden="true">→</span>
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </section>

        <aside className={styles.notice}>
          <div className={styles.noticeTab}>
            <span className={styles.noticeKicker}>WRITE IN</span>
            <span className={styles.noticeTitle}>{whatsNew.footerTitle}</span>
          </div>
          <p className={styles.noticeText}>
            {whatsNew.footerText}{' '}
            <a className={list.mail} href={`mailto:${copy.common.contactEmail}`}>
              {copy.common.contactEmail}
            </a>
          </p>
        </aside>
      </main>
    </Layout>
  );
}
