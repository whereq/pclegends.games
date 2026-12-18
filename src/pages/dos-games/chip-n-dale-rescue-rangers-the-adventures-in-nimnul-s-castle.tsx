import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/chip-n-dale-rescue-rangers-the-adventures-in-nimnul-s-castle';

/** Chip 'N Dale Rescue Rangers - The Adventures in Nimnul's Castle — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
