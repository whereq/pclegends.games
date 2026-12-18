import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/pc-sherlock-a-game-of-logic-deduction';

/** PC-Sherlock - A Game of Logic & Deduction — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
