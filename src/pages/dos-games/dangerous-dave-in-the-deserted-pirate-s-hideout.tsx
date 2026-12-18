import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/dangerous-dave-in-the-deserted-pirate-s-hideout';

/** Dangerous Dave in the Deserted Pirate's Hideout — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
