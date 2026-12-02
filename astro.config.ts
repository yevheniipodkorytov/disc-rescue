import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { config } from './src/config';

// https://astro.build/config
export default defineConfig({
  site: config.url,
  vite: {
    plugins: [tailwindcss()],
  },
});
