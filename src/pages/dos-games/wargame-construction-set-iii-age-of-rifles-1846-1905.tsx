import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/wargame-construction-set-iii-age-of-rifles-1846-1905';

/** Wargame Construction Set III Age of Rifles 1846-1905 — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
