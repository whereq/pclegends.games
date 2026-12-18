import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/90s-s3m-it-xm-music-from-various-people-in-the-hague';

/** 90s S3M/IT/XM Music, from various people in The Hague — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
