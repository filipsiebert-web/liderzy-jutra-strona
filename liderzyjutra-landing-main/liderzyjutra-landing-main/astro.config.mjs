// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Required for the absolute URLs in the Open Graph tags — social crawlers
  // reject relative og:image paths, so previews break without this.
  site: 'https://liderzyjutra.com',
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl', 'en', { path: 'ua', codes: ['uk'] }],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
