import { defineConfig } from 'astro/config';

// The GitHub Pages workflow sets SITE_ORIGIN and BASE_PATH. Locally both are empty,
// so the site runs at the root. A custom domain needs no change here.
export default defineConfig({
  site: process.env.SITE_ORIGIN || undefined,
  base: process.env.BASE_PATH || '/',
  devToolbar: { enabled: false },
});
