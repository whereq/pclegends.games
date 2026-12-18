import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/terep-2-a-k-a-deformers-plus-1';

/** Terep 2 (a.k.a. Deformers, plus 1) — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
