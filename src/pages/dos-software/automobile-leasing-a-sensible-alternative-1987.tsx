import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/automobile-leasing-a-sensible-alternative-1987';

/** Automobile Leasing: A Sensible Alternative 1987 — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
