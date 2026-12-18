import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/microsoft-word-5-5-for-dos-uk-english';

/** Microsoft Word 5.5 for DOS (UK English) — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
