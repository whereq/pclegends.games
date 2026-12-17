/**
 * Where a reader can chip in. One list, read by the /support page; the
 * footer, the navbar button, the About page and the card on every game page
 * all point at /support, so a new platform is added here and nowhere else.
 *
 * `url: null` keeps a platform off the page until its account is set up —
 * a dead "coming soon" button is worse than no button.
 *
 * `zhFirst` floats a platform to the top of the Chinese page: Chinese
 * readers mostly pay with WeChat Pay or Alipay, which only Afdian takes.
 */
export type SupportPlatformId = 'afdian' | 'buymeacoffee' | 'kofi' | 'github';

export type SupportPlatform = {
  id: SupportPlatformId;
  name: string;
  url: string | null;
  zhFirst?: boolean;
};

export const SUPPORT_PLATFORMS: SupportPlatform[] = [
  {id: 'buymeacoffee', name: 'Buy Me a Coffee', url: 'https://buymeacoffee.com/whereq'},
  {id: 'kofi', name: 'Ko-fi', url: null},
  {id: 'github', name: 'GitHub Sponsors', url: null},
  {id: 'afdian', name: '爱发电 Afdian', url: null, zhFirst: true},
];

/** The platforms that are live, in the order a reader of `locale` sees them. */
export function supportPlatformsFor(locale: string): SupportPlatform[] {
  const live = SUPPORT_PLATFORMS.filter((p) => p.url);
  if (!locale.startsWith('zh')) return live;
  return [...live.filter((p) => p.zhFirst), ...live.filter((p) => !p.zhFirst)];
}
