# GTA6MODS

[English](README.md) · **Español** · [Português](README.pt-BR.md)

La interfaz de GTA6MODS, un sitio comunitario para encontrar mods, centrado en GTA 6. También cubre GTA 5, en doce idiomas.

**El sitio: [gta6mods.cloud](https://gta6mods.cloud)** · Vista previa de la interfaz: [gt6mods.netlify.app](https://gt6mods.netlify.app)

> **Vista previa.** Todos los mods, creadores y números son inventados. Este repositorio contiene solo la interfaz: las cuentas, los envíos y la moderación funcionan en un servidor que no forma parte de él.

## Qué hace

- Navegación por juego, categoría, etiqueta y creador, con orden y filtros.
- Búsqueda que ignora acentos y mayúsculas.
- El contenido adulto queda oculto hasta que decidas verlo.
- Funciona sin JavaScript, en el móvil y en el ordenador.
- Un mod distinto destacado cada día. [Una tarea](.github/workflows/daily.yml) registra cada elección.

## Cómo ejecutarlo

Necesitas Node 24 y [pnpm](https://pnpm.io/installation) 12.

```sh
pnpm i
pnpm dev
```

Abre http://127.0.0.1:4321.

## Dónde está cada cosa

| Carpeta | Qué contiene |
|---|---|
| `src/` | Páginas, componentes y estilos, en [Astro](https://astro.build) |
| `content/` | Noticias y políticas, un archivo por idioma |
| `packages/i18n/` | Textos de la interfaz |
| `packages/catalog/`, `data/` | Catálogo de mods de la comunidad, con enlace y crédito, búsqueda y filtros |
| `packages/core/` | Idiomas, direcciones y SEO |

## Qué no aceptamos

Archivos del juego, versiones filtradas o enlaces a ellos.

## Licencia

Código: [AGPL-3.0-or-later](LICENSE). Los mods pertenecen a sus creadores. Las imágenes no entran en estas licencias: mira los [créditos](public/photos/CREDITS.md).

GTA6MODS es un proyecto independiente de fans, sin relación con ninguna editora de juegos ni aprobación de ellas. Los nombres de los juegos son marcas de sus dueños.
