import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/variable-speed-morse-code-generator-morsecod-bas';

/** Variable-speed Morse Code Generator (MORSECOD.BAS) — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
