import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/morabis-i-quest-for-the-amulet-of-sae-gore';

/** Morabis I: Quest for the Amulet of Sae'gore — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
