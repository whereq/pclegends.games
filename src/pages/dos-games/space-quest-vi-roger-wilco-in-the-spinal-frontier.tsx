import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/space-quest-vi-roger-wilco-in-the-spinal-frontier';

/** Space Quest VI - Roger Wilco in the Spinal Frontier — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
