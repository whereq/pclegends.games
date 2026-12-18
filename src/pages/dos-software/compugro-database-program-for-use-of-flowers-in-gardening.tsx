import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/compugro-database-program-for-use-of-flowers-in-gardening';

/** Compugro Database Program For Use Of Flowers In Gardening — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
