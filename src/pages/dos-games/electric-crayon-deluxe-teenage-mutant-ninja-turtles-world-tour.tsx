import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/electric-crayon-deluxe-teenage-mutant-ninja-turtles-world-tour';

/** Electric Crayon Deluxe - Teenage Mutant Ninja Turtles - World Tour — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
