import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/sm3hxd-dsp-cw-soundcard-tnc';

/** SM3HXD DSP-CW Soundcard TNC — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
