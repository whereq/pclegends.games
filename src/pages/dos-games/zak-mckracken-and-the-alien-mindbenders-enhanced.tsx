import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/zak-mckracken-and-the-alien-mindbenders-enhanced';

/** Zak McKracken and the Alien Mindbenders Enhanced — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
