import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/john-benson-s-winning-rotisserie-baseball-draft-software';

/** John Benson's Winning Rotisserie® Baseball Draft Software — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
