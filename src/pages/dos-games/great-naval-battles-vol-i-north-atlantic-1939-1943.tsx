import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/great-naval-battles-vol-i-north-atlantic-1939-1943';

/** Great Naval Battles Vol I - North Atlantic 1939-1943 — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
