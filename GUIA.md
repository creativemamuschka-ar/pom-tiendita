# Guía para actualizar la página

No hace falta saber programar. Todo lo que cambia seguido está en dos lugares:

## 1. Datos de la tienda → `src/data/tienda.json`

Nombre, WhatsApp, Instagram, medios de pago, envíos, los pasos de compra y los textos de
"qué hacemos". Cambiás el texto entre comillas y listo.

- `whatsapp`: el número **solo con dígitos**, con código de país, sin `+` ni espacios
  (Argentina: `549` + característica sin 0 + número sin 15). Ej: `5491123456789`.
- `whatsappTexto`: el mismo número como querés que se lea en la página.
- `instagram`: el usuario sin `@`.
- `email`: si lo dejás vacío (`""`) no aparece.

## 2. Publicaciones → `src/content/publicaciones/`

Cada publicación es un archivo `.md`. Para agregar una, copiá una existente, cambiale el nombre
y editá los datos de arriba (entre las líneas `---`) y el texto de abajo.

| Campo | ¿Obligatorio? | Para qué |
|---|---|---|
| `titulo` | Sí | El nombre del producto |
| `fecha` | Sí | `AAAA-MM-DD`. Las más nuevas aparecen primero |
| `foto` | No | `./fotos/nombre.jpg` (la foto va en la carpeta `fotos`) |
| `fotos` | No | Lista de fotos para un set (la primera es la portada) |
| `precios` | No | Lista de opciones del set: `cantidad` y `precio` |
| `fotoAlt` | No | Qué se ve en la foto (para accesibilidad) |
| `precio` | No | Texto libre: `$ 6.000`, `Desde $ 8.500`, `Consultar` |
| `etiqueta` | No | Una palabra: Navidad, Personalizado, Clásicos… |
| `destacado` | No | `true` para mostrarla grande primera |
| `oculto` | No | `true` para esconderla sin borrarla |
| `forma`, `color` | No | Ilustración si no hay foto. Formas: corazon, estrella, nube, flor, muneco, arbol, circulo, conejo. Colores: coral, manteca, menta, cielo, rosa |

### Sets (varias fotos y precios por cantidad)

Un set es una publicación con `fotos` (la primera es la portada) y `precios`:

```md
---
titulo: Set Navidad
fecha: 2026-12-02
etiqueta: Set temático
fotos:
  - ./fotos/navidad-completo.jpg
  - ./fotos/navidad-arbol.jpg
  - ./fotos/navidad-estrella.jpg
precios:
  - cantidad: 3 cortadores a elección
    precio: $ 6.500
  - cantidad: Set completo (8 cortadores)
    precio: $ 15.000
---
Texto breve del set.
```

En la tarjeta se ve "Desde" con el primer precio, y al tocarla se abre el set con la galería y
un botón "Pedir" por cada opción. Cada set tiene su propio enlace para compartir, por ejemplo
`.../pom-tiendita/#set-navidad` (el nombre sale del archivo, sin la fecha).

### Filtros y "Ver más"

Los botones de filtro se arman solos con las etiquetas que uses (por eso conviene repetir
siempre la misma palabra: "Navidad", no a veces "Navideño"). El buscador busca en el título,
la etiqueta y el texto, con o sin tildes. Se muestran 9 publicaciones y el botón "Ver más"
suma de a 9; ese número se cambia en `publicacionesPorTanda` dentro de `tienda.json`.

El botón "Consultar" de cada publicación abre WhatsApp con el nombre del producto ya escrito.

## La forma más fácil: pedírselo a Claude

Mandale a Claude la foto y un texto ("subí este set de Pascua a $5000") y usa la skill
`nueva-publicacion` para armar el archivo, revisarlo y publicarlo.

## Probar en tu compu (opcional)

```bash
npm install
npm run dev        # abre la página en http://localhost:4321
npm run build      # genera la versión final en dist/
```
