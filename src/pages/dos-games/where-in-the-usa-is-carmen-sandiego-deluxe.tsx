import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/where-in-the-usa-is-carmen-sandiego-deluxe';

/** Where in the USA is Carmen Sandiego Deluxe — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
