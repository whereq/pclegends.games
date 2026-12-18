import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/intel-overdrive-processor-demonstration-and-diagnostics';

/** Intel OverDrive® Processor Demonstration and Diagnostics — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
