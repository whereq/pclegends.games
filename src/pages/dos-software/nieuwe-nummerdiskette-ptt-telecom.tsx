import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/nieuwe-nummerdiskette-ptt-telecom';

/** Nieuwe Nummerdiskette PTT Telecom — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
