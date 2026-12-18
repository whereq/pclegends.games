import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/polynomial-decomposition-with-horner-s-scheme-english-version';

/** Polynomial decomposition with Horner's scheme (English version) — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
