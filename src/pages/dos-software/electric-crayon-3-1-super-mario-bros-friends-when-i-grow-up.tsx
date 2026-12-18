import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/electric-crayon-3-1-super-mario-bros-friends-when-i-grow-up';

/** Electric Crayon 3.1 - Super Mario Bros & Friends - When I Grow Up — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
