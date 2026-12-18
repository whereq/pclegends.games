import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/mikrobitti-94-95-mbnet-ohjelmat';

/** MikroBitti '94/'95 - MBnet-ohjelmat — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
