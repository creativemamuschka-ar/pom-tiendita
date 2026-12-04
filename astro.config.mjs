// @ts-check
import { defineConfig } from 'astro/config';

// SITE y BASE se completan cuando publiquemos (GitHub Pages / Netlify).
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
  base: process.env.BASE_PATH || '/',
});
