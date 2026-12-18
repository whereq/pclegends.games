import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/lunchtime-of-the-damned-reality-on-the-norm-1';

/** Lunchtime of the Damned - Reality On The Norm 1 — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
