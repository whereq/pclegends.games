import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/ibm-pc-dos-3812-pageprinter-driver-6466981';

/** IBM PC/DOS 3812 Pageprinter Driver [6466981] — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
