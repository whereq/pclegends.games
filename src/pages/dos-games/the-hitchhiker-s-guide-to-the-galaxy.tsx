import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/the-hitchhiker-s-guide-to-the-galaxy';

/** The Hitchhiker's Guide to the Galaxy — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
