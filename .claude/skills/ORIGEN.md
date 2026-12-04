# Origen de las skills

Copiadas de sus repositorios oficiales el 2026-12-04 y revisadas antes de agregarlas.
Para actualizarlas, volver a copiar la carpeta desde el repo original.

| Carpeta | Repositorio | Commit | Licencia |
|---|---|---|---|
| `emil-design-eng`, `choreograph` | https://github.com/emilkowalski/skills | f2a50de | MIT |
| `impeccable` | https://github.com/pbakaus/impeccable (`.claude/skills/impeccable`) | c3f11b6 | Apache 2.0 |
| `design-taste-frontend` | https://github.com/Leonxlnx/taste-skill (`skills/taste-skill`) | 952435f | MIT |
| `playwright-skill` | https://github.com/lackeyjb/playwright-skill | dd47a6a | MIT |
| `nueva-publicacion` | propia de este proyecto | | |

Notas de la revisión:
- **Impeccable**: su script `scripts/impeccable` descarga un binario la primera vez que se usa
  (verificado con `engine-checksums.txt`). Se puede usar solo como guía sin correr el script.
- **Taste Skill**: trae un hook `Stop` que corre `scripts/gate.mjs` (un chequeo en el navegador)
  al terminar cada respuesta cuando la skill está activa. Sus reglas pensadas para sitios de
  ejemplo (como "no mostrar teléfonos reales") no aplican acá: el pedido de la tienda manda.
- **Playwright**: hay también una skill oficial de Microsoft (`microsoft/playwright-cli`);
  se eligió la de lackeyjb porque escribe scripts de Playwright comunes.
