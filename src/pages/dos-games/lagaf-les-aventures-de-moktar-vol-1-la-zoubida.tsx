import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/lagaf-les-aventures-de-moktar-vol-1-la-zoubida';

/** Lagaf - Les Aventures de Moktar - Vol 1 - La Zoubida — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
