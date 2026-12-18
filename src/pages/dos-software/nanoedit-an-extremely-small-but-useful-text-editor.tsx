import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/nanoedit-an-extremely-small-but-useful-text-editor';

/** Nanoedit, An Extremely Small But Useful Text Editor — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
