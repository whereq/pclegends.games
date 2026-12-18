import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/martti-hemmink-inen-madeiralta-kotiin';

/** Martti Hemminkäinen: Madeiralta kotiin — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
