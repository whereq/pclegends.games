import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/chamber-of-the-sci-fi-mutant-priestess';

/** Chamber of the Sci-Fi Mutant Priestess — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
