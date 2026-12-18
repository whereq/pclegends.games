import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/sherlock-holmes-the-case-of-the-serrated-scalpel';

/** Sherlock Holmes - The Case of the Serrated Scalpel — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
