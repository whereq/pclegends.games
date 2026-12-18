import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/20-20-good-text-editor-for-visually-impaired-users';

/** 20-20: Good Text Editor For Visually Impaired Users — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
