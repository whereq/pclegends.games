import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/mikrobitti-1996-mbnet-ohjelmat';

/** MikroBitti 1996 - MBnet-ohjelmat — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
