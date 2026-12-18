import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/am-tax-90-fed-income-tax-prep-for-fy-90';

/** Am-tax '90 Fed Income Tax Prep For Fy '90 — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
