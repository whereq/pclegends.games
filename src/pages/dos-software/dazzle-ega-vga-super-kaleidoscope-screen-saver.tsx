import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/dazzle-ega-vga-super-kaleidoscope-screen-saver';

/** Dazzle Ega/vga Super-kaleidoscope Screen Saver — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
