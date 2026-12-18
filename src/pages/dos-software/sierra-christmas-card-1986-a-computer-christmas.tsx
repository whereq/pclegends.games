import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/sierra-christmas-card-1986-a-computer-christmas';

/** Sierra Christmas Card 1986: A Computer Christmas — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
