import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/dos-tekstfile-editor-met-borland-turbo-vision';

/** DOS tekstfile editor met Borland Turbo Vision — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
