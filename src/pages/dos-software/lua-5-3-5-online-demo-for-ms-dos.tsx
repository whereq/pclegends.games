import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/lua-5-3-5-online-demo-for-ms-dos';

/** Lua 5.3.5 Online Demo for MS-DOS — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
