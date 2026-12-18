import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/phantasmagoria-2-a-puzzle-of-the-flesh';

/** Phantasmagoria 2 - A Puzzle of the Flesh — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
