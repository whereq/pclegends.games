import React from 'react';
import Layout from '@theme/Layout';
import {useCopy, useLocale} from '../hooks/useCopy';
import RichText from '../components/RichText';
import {supportPlatformsFor} from '../data/support';
import about from './about.module.css';
import styles from './support.module.css';

/**
 * How to support the archive. The navbar button, the footer link, the card
 * on every game page and the About page all lead here. The platforms are
 * listed in `src/data/support.ts` — only the live ones show, and the Chinese
 * page puts the one Chinese readers can pay with first. The words live in
 * `src/data/site-copy.ts`, both languages.
 */
export default function Support(): React.JSX.Element {
  const copy = useCopy();
  const platforms = supportPlatformsFor(useLocale());

  return (
    <Layout title={copy.support.title} description={copy.support.description}>
      <main className={about.page}>
        <header className={about.hero}>
          <p className={about.docline}>
            <span className={about.docTag}>DOC PCL-☕</span>
            <span>{copy.support.eyebrow}</span>
          </p>
          <h1 className={about.title}>{copy.support.heading}</h1>
          <p className={about.lead}>{copy.support.lead}</p>
        </header>

        <section className={about.section}>
          <h2 className={about.sectionTitle}>
            <span className={about.sectionNum}>1.0</span>
            {copy.support.waysTitle}
          </h2>
          <ul className={styles.platforms}>
            {platforms.map((platform) => (
              <li key={platform.id}>
                <a
                  className={styles.platform}
                  href={platform.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-platform={platform.id}>
                  <span className={styles.platformName}>{platform.name}</span>
                  <span className={styles.platformNote}>
                    {copy.support.platformNotes[platform.id]}
                  </span>
                  <span className={styles.platformGo}>
                    {copy.support.open} {new URL(platform.url!).host} ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className={about.section}>
          <h2 className={about.sectionTitle}>
            <span className={about.sectionNum}>2.0</span>
            {copy.support.whyTitle}
          </h2>
          <ul className={styles.list}>
            {copy.support.why.map((line) => (
              <li key={line.slice(0, 40)}>
                <RichText text={line} />
              </li>
            ))}
          </ul>
        </section>

        <section className={about.section}>
          <h2 className={about.sectionTitle}>
            <span className={about.sectionNum}>3.0</span>
            {copy.support.otherTitle}
          </h2>
          <ul className={styles.list}>
            {copy.support.other.map((line) => (
              <li key={line.slice(0, 40)}>
                <RichText text={line} />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </Layout>
  );
}
