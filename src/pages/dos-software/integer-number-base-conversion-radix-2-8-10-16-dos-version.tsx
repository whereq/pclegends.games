import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/integer-number-base-conversion-radix-2-8-10-16-dos-version';

/** Integer number base conversion, radix 2-8-10-16, DOS version — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
