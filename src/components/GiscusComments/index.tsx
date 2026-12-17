import React from 'react';
import Giscus from '@giscus/react';
import { useColorMode } from '@docusaurus/theme-common';
import { useIsChinese } from '../../hooks/useCopy';

/**
 * The comment thread, on every page that opens one.
 *
 * The ids are GitHub's own, and they have to agree with each other:
 * `repoId` is the repository's GraphQL id, and `categoryId` is the GraphQL
 * id of the discussion category the threads live in. The category name has
 * to match the id, or giscus cannot resolve it and the widget cannot open
 * a thread.
 *
 * The threads live in this repository's own Discussions, under **General** —
 * not in the docs hub's. A game page is about the game, and the reader who
 * has just played it is answering here.
 *
 * The thread follows the page's path, so the English and the Chinese page of
 * a game each have their own — and the widget speaks the page's language.
 *
 * Brought back on 17 December 2026; it was taken out on 5 December, during
 * the AdSense clean-up, and the privacy policy names it again in both
 * languages.
 *
 * To read the ids again after a repository is renamed or transferred:
 *
 *     gh api graphql -f query='
 *     query {
 *       repository(owner: "whereq", name: "pclegends.games") {
 *         id
 *         discussionCategories(first: 25) { nodes { id name } }
 *       }
 *     }'
 */
export default function GiscusComments(): React.JSX.Element {
  const { colorMode } = useColorMode();
  const chinese = useIsChinese();

  return (
    <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(245, 166, 35, 0.15)' }}>
      <Giscus
        id="comments"
        repo="whereq/pclegends.games"
        repoId="R_kgDOV6mb3g"
        category="General"
        categoryId="DIC_kwDOV6mb3s4DL5Ik"
        mapping="pathname"
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme={colorMode === 'dark' ? 'dark_dimmed' : 'light'}
        lang={chinese ? 'zh-CN' : 'en'}
        loading="lazy"
      />
    </div>
  );
}
