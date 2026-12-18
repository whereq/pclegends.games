import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/ford-simulator-buyer-s-guide-customer-response';

/** Ford Simulator / Buyer's Guide / Customer Response — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
