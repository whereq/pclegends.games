import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/microsoft-visual-basic-1-0-professional-for-ms-dos';

/** Microsoft Visual Basic 1.0 Professional for MS-DOS — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
