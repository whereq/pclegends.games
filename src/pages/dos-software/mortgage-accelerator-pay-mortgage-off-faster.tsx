import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/mortgage-accelerator-pay-mortgage-off-faster';

/** Mortgage Accelerator Pay Mortgage Off Faster — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
