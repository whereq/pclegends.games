import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/afkortingenlijst-raadplegen-en-onderhouden-dos-versie';

/** Afkortingenlijst raadplegen en onderhouden - DOS versie — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
