import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/patton-strikes-back-the-battle-of-the-bulge';

/** Patton Strikes Back - The Battle of the Bulge — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
