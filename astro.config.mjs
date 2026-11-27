// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import siteContent from './src/content/site.json' with { type: 'json' };

// https://astro.build/config
export default defineConfig({
  // Production URL comes from content, used for canonical + Open Graph URLs.
  site: siteContent.url,
  vite: {
    plugins: [tailwindcss()],
  },
});
