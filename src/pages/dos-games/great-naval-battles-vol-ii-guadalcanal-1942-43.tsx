import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/great-naval-battles-vol-ii-guadalcanal-1942-43';

/** Great Naval Battles Vol II - Guadalcanal 1942-43 — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
