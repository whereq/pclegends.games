import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/disney-s-beauty-and-the-beast-be-our-guest';

/** Disney's Beauty and the Beast - Be Our Guest — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
