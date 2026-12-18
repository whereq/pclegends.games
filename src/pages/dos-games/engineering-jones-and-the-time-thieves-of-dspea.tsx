import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/engineering-jones-and-the-time-thieves-of-dspea';

/** Engineering Jones And The Time Thieves Of Dspea — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
