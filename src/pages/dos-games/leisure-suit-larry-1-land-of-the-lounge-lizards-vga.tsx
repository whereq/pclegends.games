import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/leisure-suit-larry-1-land-of-the-lounge-lizards-vga';

/** Leisure Suit Larry 1 - Land of the Lounge Lizards VGA — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
