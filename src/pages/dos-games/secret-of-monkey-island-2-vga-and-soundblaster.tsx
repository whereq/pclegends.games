import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/secret-of-monkey-island-2-vga-and-soundblaster';

/** Secret of Monkey Island 2 (VGA and SoundBlaster) — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
