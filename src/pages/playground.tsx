import React from 'react';
import Layout from '@theme/Layout';
import {useCopy} from '../hooks/useCopy';
import styles from './about.module.css';

const DOSBOX_REPO = 'https://github.com/whereq/whereq-dosbox';
const DOSBOX_APK = 'https://github.com/whereq/whereq-dosbox/releases';
const DOSBOX_ATLAS = 'https://whereq.github.io/atlas/universe/whereq-dosbox/';

/**
 * The walk notes carry a little emphasis in their copy: `**bold**` for a key
 * or a control the reader presses, `*italic*` for a banner's own words.
 * Render those two marks and nothing else — the notes are plain strings in
 * site-copy.ts, and a full Markdown pass would be more than they need.
 */
function emphasis(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

/**
 * The playground page: the two players that run the games (A-DOS and
 * WhereQ-DOSBox, A-DOS favoured) side by side, a full walkthrough of
 * WhereQ-DOSBox, and the Chinese DOS collections the bundles themselves are
 * gathered from.
 *
 * The comparison reuses `copy.about.compare`; the page's own words are
 * `copy.playground`. It shares `about.module.css`.
 */
export default function Playground(): React.JSX.Element {
  const copy = useCopy();
  const play = copy.playground;
  const {compare} = copy.about;

  // The walkthrough runs in blocks: a frame may carry the heading of the
  // block it opens. The frame numbers keep counting across the blocks.
  const walkGroups: {
    heading?: string;
    frames: {frame: (typeof play.walk)[number]; no: number}[];
  }[] = [];
  play.walk.forEach((frame, index) => {
    const entry = {frame, no: index + 1};
    const last = walkGroups[walkGroups.length - 1];
    if (frame.heading) {
      walkGroups.push({heading: frame.heading, frames: [entry]});
    } else if (last) {
      last.frames.push(entry);
    } else {
      walkGroups.push({frames: [entry]});
    }
  });

  return (
    <Layout title={play.title} description={play.description}>
      <main className={styles.page}>
        <header className={styles.hero}>
          <p className={styles.docline}>
            <span className={styles.docTag}>DOC PCL-003</span>
            <span>{play.eyebrow}</span>
          </p>
          <h1 className={styles.title}>{play.heading}</h1>
          <p className={styles.lead}>{play.lead}</p>
        </header>

        {/* ── The two players ──────────────────────────────── */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionNum}>1.0</span>
            {play.runTitle}
          </h2>
          <p className={styles.para}>{compare.intro}</p>

          <div className={styles.compare}>
            {/* WhereQ-DOSBox */}
            <article className={styles.tool}>
              <div className={styles.toolHead}>
                <span className={styles.toolMark}>
                  <img src="/img/whereq-dosbox-mark.png" alt="" width={48} height={48} />
                </span>
                <div>
                  <h3 className={styles.toolName}>WhereQ-DOSBox</h3>
                  <span className={styles.toolKind}>{compare.dosbox.kind}</span>
                </div>
              </div>
              <ul className={styles.toolPoints}>
                {compare.dosbox.points.map((point) => (
                  <li key={point.slice(0, 24)}>{point}</li>
                ))}
              </ul>
              <div className={styles.toolExtras}>
                <a
                  className={`${styles.btn} ${styles.btnGhost}`}
                  href={DOSBOX_ATLAS}
                  target="_blank"
                  rel="noopener noreferrer">
                  {compare.dosbox.atlas} ↗
                </a>
                <a
                  className={styles.toolRepo}
                  href={DOSBOX_REPO}
                  target="_blank"
                  rel="noopener noreferrer">
                  github.com/whereq/whereq-dosbox ↗
                </a>
              </div>
              <a
                className={`${styles.btn} ${styles.btnPrimary} ${styles.toolCta}`}
                href={DOSBOX_APK}
                target="_blank"
                rel="noopener noreferrer">
                ↓ {compare.dosbox.apk}
              </a>
            </article>

            {/* A-DOS */}
            <article className={styles.tool}>
              <div className={styles.toolHead}>
                <span className={styles.toolMark}>
                  <img src="/img/a-dos-mark.png" alt="A-DOS" width={48} height={48} />
                </span>
                <div>
                  <h3 className={styles.toolName}>A-DOS</h3>
                  <span className={styles.toolKind}>{compare.ados.kind}</span>
                </div>
              </div>
              <ul className={styles.toolPoints}>
                {compare.ados.points.map((point) => (
                  <li key={point.slice(0, 24)}>{point}</li>
                ))}
              </ul>
              <p className={styles.toolNote}>{compare.ados.note}</p>
              <a
                className={`${styles.btn} ${styles.btnPrimary} ${styles.toolCta}`}
                href={compare.ados.href}
                target="_blank"
                rel="noopener noreferrer">
                ▶ {compare.ados.cta}
              </a>
            </article>
          </div>
        </section>

        {/* ── WhereQ-DOSBox walkthrough ────────────────────── */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionNum}>2.0</span>
            {play.walkTitle}
          </h2>
          <p className={styles.para}>{play.walkIntro}</p>

          {/* What the current release changed — the guide's own notes. */}
          <div className={styles.walkNotes}>
            {play.walkNotes.map((note) => (
              <div key={note.title}>
                <h3 className={styles.walkNoteTitle}>{note.title}</h3>
                <p className={styles.walkNoteBody}>{emphasis(note.body)}</p>
              </div>
            ))}
          </div>

          {walkGroups.map((group) => (
            <div className={styles.walkGroup} key={group.heading ?? 'walk'}>
              {group.heading ? (
                <h3 className={styles.walkGroupTitle}>{group.heading}</h3>
              ) : null}
              <ol className={styles.walk}>
                {group.frames.map(({frame, no}) => (
                  <li
                    className={`${styles.walkFrame} ${frame.portrait ? styles.walkPortrait : ''}`}
                    key={frame.img}>
                    <figure className={styles.walkFig}>
                      <span className={styles.walkNum}>{String(no).padStart(2, '0')}</span>
                      <img
                        className={styles.walkImg}
                        src={frame.img}
                        alt={frame.caption}
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption className={styles.walkCaption}>{frame.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        <aside className={styles.notice}>
          <div className={styles.noticeTab}>
            <span className={styles.noticeKicker}>NOTICE</span>
            <span className={styles.noticeTitle}>{copy.common.noticeTitle}</span>
          </div>
          <p className={styles.noticeText}>{copy.common.noticeText}</p>
        </aside>
      </main>
    </Layout>
  );
}
