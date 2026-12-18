import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/am-tax-1991-tax-preparation';

/** Am-tax 1991 Tax Preparation — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
