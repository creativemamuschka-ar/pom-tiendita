import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada archivo .md dentro de src/content/publicaciones/ es una publicación.
// Ver GUIA.md para la explicación de cada campo.
const publicaciones = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publicaciones' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      fecha: z.coerce.date(),
      foto: image().optional(),
      // Sets: varias fotos (la primera es la portada) y precios según la cantidad.
      fotos: z.array(image()).optional(),
      precios: z.array(z.object({ cantidad: z.string(), precio: z.string() })).optional(),
      fotoAlt: z.string().optional(),
      precio: z.string().optional(),
      etiqueta: z.string().optional(),
      forma: z
        .enum(['corazon', 'estrella', 'nube', 'flor', 'muneco', 'arbol', 'circulo', 'conejo'])
        .default('estrella'),
      color: z.enum(['coral', 'manteca', 'menta', 'cielo', 'rosa']).default('coral'),
      destacado: z.boolean().default(false),
      oculto: z.boolean().default(false),
    }),
});

export const collections = { publicaciones };
