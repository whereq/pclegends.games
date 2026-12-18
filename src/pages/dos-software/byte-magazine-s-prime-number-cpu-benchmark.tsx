import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/byte-magazine-s-prime-number-cpu-benchmark';

/** Byte Magazine's Prime Number Cpu Benchmark — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
