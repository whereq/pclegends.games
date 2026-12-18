import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/ecoquest-2-lost-secret-of-the-rainforest-demo';

/** EcoQuest 2: Lost Secret of the Rainforest (demo) — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
