import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/database-of-variable-rate-seriess-ee-savings-bonds';

/** Database Of Variable Rate Seriess Ee Savings Bonds — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
