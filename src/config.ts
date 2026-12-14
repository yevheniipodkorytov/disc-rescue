/**
 * Developer settings: things the client should NOT change in the CMS.
 * Client-editable content lives in src/content/ (site.json, ui.json, pages/, games/).
 */
export const config = {
  /** Production URL, used for canonical links, Open Graph and the sitemap. */
  url: 'https://disc-rescue.yevheniipodkorytov.workers.dev',
  /** Language/region of the site's content, e.g. "en_GB" or "sv_SE". */
  locale: 'en_GB',
  /** Browser UI color on mobile. Keep in sync with --color-bg in src/styles/theme.css. */
  themeColor: '#0f1115',
} as const;

/** "en_GB" -> "en", for <html lang>. */
export const lang = config.locale.split('_')[0];
