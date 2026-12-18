import React from 'react';
import DosGamesCatalogue from '../../components/DosGames/DosGamesCatalogue';
import {DOS_SOFTWARE_CATEGORIES, DOS_SOFTWARE_INDEX} from '../../data/dos-software-index';

/**
 * The DOS software catalogue — the tools, editors and other programs that
 * run on DOS and are not games. The same catalogue as the games', fed the
 * software section's own index and categories, so neither page carries the
 * other's data.
 */
export default function DosSoftwareIndex(): React.JSX.Element {
  return (
    <DosGamesCatalogue
      index={DOS_SOFTWARE_INDEX}
      categories={DOS_SOFTWARE_CATEGORIES}
      section="software"
    />
  );
}
