import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/ucdos-7-0-xi-wang-han-zi-xi-tong';

/** UCDOS 7.0 (希望汉字系统) — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
