import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/winter-wrap-up-in-ms-dos-qbasic';

/** Winter Wrap Up in MS-DOS QBASIC — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
