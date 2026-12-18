import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/indiana-jones-and-the-last-crusade-ega-graphics-and-soundblaster';

/** Indiana Jones and the Last Crusade (EGA Graphics and SoundBlaster) — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
