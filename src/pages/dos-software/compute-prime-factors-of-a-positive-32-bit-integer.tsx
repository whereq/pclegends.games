import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/compute-prime-factors-of-a-positive-32-bit-integer';

/** Compute prime factors of a positive 32-bit integer — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
