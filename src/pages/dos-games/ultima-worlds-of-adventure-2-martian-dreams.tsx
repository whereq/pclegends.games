import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/ultima-worlds-of-adventure-2-martian-dreams';

/** Ultima: Worlds of Adventure 2 - Martian Dreams — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
