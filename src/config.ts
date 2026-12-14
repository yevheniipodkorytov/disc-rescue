/**
 * Developer settings: things the client should NOT change in the CMS.
 * Client-editable content lives in src/content/ (site.json, ui.json, pages/, games/).
 */
export const config: {
  url: string;
  locale: string;
  themeColor: string;
  forms: { endpoint: string; accessKey: string };
} = {
  /** Production URL, used for canonical links, Open Graph and the sitemap. */
  url: 'https://disc-rescue.yevheniipodkorytov.workers.dev',
  /** Language/region of the site's content, e.g. "en_GB" or "sv_SE". */
  locale: 'en_GB',
  /** Browser UI color on mobile. Keep in sync with --color-bg in src/styles/theme.css. */
  themeColor: '#0f1115',
  /**
   * Form delivery (Web3Forms): emails each submission to the inbox the key was created for.
   * The access key is public by design. Empty = forms show a "not connected" notice.
   */
  forms: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: 'a8b4a878-53bc-4702-b0bd-7befa85aa5ce',
  },
};

/** "en_GB" -> "en", for <html lang>. */
export const lang = config.locale.split('_')[0];
