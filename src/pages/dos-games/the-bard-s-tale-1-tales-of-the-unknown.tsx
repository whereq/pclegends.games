import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/the-bard-s-tale-1-tales-of-the-unknown';

/** The Bard's Tale 1 - Tales Of The Unknown — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
