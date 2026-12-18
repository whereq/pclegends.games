import React from 'react';
import DosGamePage from '../../components/DosGames/DosGamePage';
import entry from '../../data/dos-software/videomedia-vpc-librarian-edl-storage-and-retrieval-software';

/** Videomedia VPC Librarian EDL Storage and Retrieval Software — the DOS software catalogue. */
export default function DosGame(): React.JSX.Element {
  return <DosGamePage entry={entry} />;
}
