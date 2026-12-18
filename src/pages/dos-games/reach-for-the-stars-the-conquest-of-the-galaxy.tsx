import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/reach-for-the-stars-the-conquest-of-the-galaxy';

/** Reach for the Stars - The Conquest of the Galaxy — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
