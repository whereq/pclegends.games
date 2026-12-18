import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/terminate-character-selector-t-char-non-tsr-ascii-chart';

/** Terminate Character Selector (T-CHAR) - Non-TSR ASCII chart — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
