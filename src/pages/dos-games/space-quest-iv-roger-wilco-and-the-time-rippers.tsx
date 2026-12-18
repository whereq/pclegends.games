import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/space-quest-iv-roger-wilco-and-the-time-rippers';

/** Space Quest IV - Roger Wilco and the Time Rippers — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
