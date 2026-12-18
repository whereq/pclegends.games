import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/the-adventures-of-tintin-prisoners-of-the-sun';

/** The Adventures of Tintin - Prisoners of the Sun — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
