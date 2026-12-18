import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/wizardry-i-proving-grounds-of-the-mad-overlord';

/** Wizardry I - Proving Grounds of the Mad Overlord — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
