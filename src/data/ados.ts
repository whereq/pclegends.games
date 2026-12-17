/**
 * A-DOS on Google Play, and the link every game page sends a reader through.
 *
 * The link carries a Play install referrer, so Play Console's acquisition
 * report can say which page an install came from: `utm_source` is always
 * `pclegends`, `utm_medium` is the spot on the page (`game-header`,
 * `game-panel`), and `utm_campaign` is the game's slug. Play reads the
 * `referrer` parameter as one URL-encoded string, so it is encoded whole.
 *
 * Google Analytics sees the same click as an outbound click (enhanced
 * measurement), with the whole URL — slug included — as its link_url.
 */
export const ADOS_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.whereq.ados';

export function adosPlayLink(slug: string, placement: string): string {
  const referrer = `utm_source=pclegends&utm_medium=${placement}&utm_campaign=${slug}`;
  return `${ADOS_PLAY_URL}&referrer=${encodeURIComponent(referrer)}`;
}
