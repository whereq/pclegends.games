import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-games/starflight-2-trade-routes-of-the-cloud-nebula';

/** Starflight 2 - Trade Routes of the Cloud Nebula — the DOS games catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
