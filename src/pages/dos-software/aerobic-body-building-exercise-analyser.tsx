import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/aerobic-body-building-exercise-analyser';

/** Aerobic & Body Building Exercise Analyser — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
