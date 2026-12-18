import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/indiana-jones-and-the-fate-of-atlantis-demo';

/** Indiana Jones and the Fate of Atlantis (demo) — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
