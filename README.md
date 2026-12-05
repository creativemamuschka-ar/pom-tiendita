# POM · cortadores de galletitas impresos en 3D

Sitio estático hecho con [Astro](https://astro.build). Para actualizar contenido, leé [GUIA.md](GUIA.md).

- `src/data/tienda.json`: datos de la tienda (contacto, pagos, envíos).
- `src/content/publicaciones/`: una publicación por archivo Markdown.
- `src/pages/index.astro`: la página. `src/styles/global.css`: colores y tipografía.
- `scripts/capturas.mjs`: capturas con Playwright en escritorio, tablet y celular.
- `.claude/skills/`: skills de diseño y de trabajo de este proyecto (ver `.claude/skills/ORIGEN.md`).

## Publicación

Cada push a `main` publica el sitio en GitHub Pages con `.github/workflows/publicar.yml`
(la dirección y la carpeta las toma solo de la configuración de Pages).
Para que funcione: Settings → Pages → Source: **GitHub Actions**.

Las fotos de cada set están en `src/content/publicaciones/fotos/<set>/`.
