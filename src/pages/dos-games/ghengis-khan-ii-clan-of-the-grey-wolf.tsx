import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/ghengis-khan-ii-clan-of-the-grey-wolf';

/** Ghengis Khan II - Clan of the Grey Wolf — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
