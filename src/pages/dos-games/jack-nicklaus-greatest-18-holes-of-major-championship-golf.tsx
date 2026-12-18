import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/jack-nicklaus-greatest-18-holes-of-major-championship-golf';

/** Jack Nicklaus' Greatest 18 Holes of Major Championship Golf — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
