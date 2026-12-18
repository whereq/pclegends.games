import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/dos-text-file-editor-using-borland-turbo-vision';

/** DOS Text file Editor using Borland Turbo Vision — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
