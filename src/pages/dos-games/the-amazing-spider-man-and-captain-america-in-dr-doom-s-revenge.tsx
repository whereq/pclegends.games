import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/the-amazing-spider-man-and-captain-america-in-dr-doom-s-revenge';

/** The Amazing Spider-Man and Captain America in Dr. Doom's Revenge! — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
