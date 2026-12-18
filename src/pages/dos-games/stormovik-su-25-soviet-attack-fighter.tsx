import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/stormovik-su-25-soviet-attack-fighter';

/** Stormovik - SU-25 Soviet Attack Fighter — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
