import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/assembly-8086-bad-apple-with-pc-speaker-music-demo';

/** Assembly 8086 Bad Apple!! with PC-Speaker Music Demo — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
