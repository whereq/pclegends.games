import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/gold-of-the-americas-the-conquest-of-the-new-world';

/** Gold of the Americas - The Conquest of the New World — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
