// @ts-check
import { defineConfig } from 'astro/config';

// En GitHub Pages, la dirección y la carpeta las completa el workflow de publicación
// (.github/workflows/publicar.yml). En tu compu se usa la raíz.
export default defineConfig({
  site: process.env.SITE_URL || 'https://pom-tiendita.github.io',
  base: process.env.BASE_PATH || '/',
});
