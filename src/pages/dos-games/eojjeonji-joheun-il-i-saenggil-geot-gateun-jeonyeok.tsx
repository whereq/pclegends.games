import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/eojjeonji-joheun-il-i-saenggil-geot-gateun-jeonyeok';

/** Eojjeonji Joheun Il-i Saenggil Geot Gateun Jeonyeok — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
