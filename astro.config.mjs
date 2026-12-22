import { defineConfig } from 'astro/config';

// The deploy workflow sets SITE_URL and BASE_PATH, so the site works both on
// the temporary github.io address and on the real domain.
export default defineConfig({
  site: process.env.SITE_URL || 'https://sawyersax.com',
  base: process.env.BASE_PATH || '/',
});
