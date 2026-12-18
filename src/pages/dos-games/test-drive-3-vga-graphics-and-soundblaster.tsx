import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/test-drive-3-vga-graphics-and-soundblaster';

/** Test Drive 3 (VGA Graphics and SoundBlaster) — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
