import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/j-r-r-tolkien-s-the-lord-of-the-rings-vol-1';

/** J.R.R. Tolkien's The Lord of the Rings Vol 1 — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
