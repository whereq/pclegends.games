import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/the-black-box-the-ultimate-game-of-hide-and-seek';

/** The Black Box: The Ultimate Game of Hide and Seek — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
