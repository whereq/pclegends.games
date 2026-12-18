import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/laura-bow-2-the-dagger-of-amon-ra';

/** Laura Bow 2 - The Dagger of Amon Ra — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
