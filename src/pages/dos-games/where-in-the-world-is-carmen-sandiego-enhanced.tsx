import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/where-in-the-world-is-carmen-sandiego-enhanced';

/** Where in the World is Carmen Sandiego Enhanced — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
