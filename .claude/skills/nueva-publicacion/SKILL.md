---
name: nueva-publicacion
description: Crea una publicación nueva (producto o novedad) en la landing de cortadores a partir de una foto y un texto breve, la revisa y la deja lista para subir. Usar cuando la persona dice "subí esta publicación", "agregá este producto", "nueva publicación" o manda fotos con un texto para la página.
---

# Nueva publicación

Las publicaciones viven en `src/content/publicaciones/`, un archivo `.md` por publicación.
Las fotos van en `src/content/publicaciones/fotos/`. El formato está explicado en `GUIA.md`.

## Pasos

1. **Juntá los datos.** De lo que mandó la persona sacá: título, texto breve (1 a 3 oraciones),
   precio (opcional), etiqueta (ej. Navidad, Personalizado, Clásicos) y si va destacada.
   Si falta el título o el texto, proponé uno corto y decilo. No inventes precios ni medidas.
2. **Foto.** Guardala en `src/content/publicaciones/fotos/<slug>.jpg` (slug en minúsculas, con
   guiones, sin tildes). Si pesa más de 2 MB o mide más de 2000 px, reducila (Astro igual genera
   versiones livianas al construir). Si no hay foto, elegí `forma` y `color` para la ilustración.
3. **Archivo.** Creá `src/content/publicaciones/AAAA-MM-DD-<slug>.md` con la fecha de hoy:

   ```md
   ---
   titulo: Set navideño de 6 cortadores
   fecha: 2026-12-01
   foto: ./fotos/set-navidad.jpg
   fotoAlt: Seis cortadores verdes con formas navideñas sobre una mesa
   precio: $ 12.000
   etiqueta: Navidad
   destacado: false
   ---
   Texto breve de la publicación.
   ```

   Para un **set** (varias fotos o varios precios) usá `fotos:` (lista, la primera es la portada)
   y `precios:` (lista de `cantidad` + `precio`) en lugar de `foto` y `precio`; ver `GUIA.md`.
   Solo una publicación debería tener `destacado: true`; si marcás una nueva, sacáselo a la anterior.
   Para esconder una vieja sin borrarla: `oculto: true`.
4. **Revisá.** `npm run build` tiene que terminar sin errores. Después `node scripts/capturas.mjs`
   y mirá `capturas/escritorio-completa.png` y `capturas/celular-completa.png`.
5. **Subí.** Commit con mensaje `Publicación: <título>` y push a `main` (el sitio se publica solo).
6. **Contale a la persona** qué se publicó y mostrale la captura.
