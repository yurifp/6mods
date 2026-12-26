---
title: Para desarrolladores
description: Feeds, una API de solo lectura y datos semanales del catálogo de GTA6MODS. Gratis, sin cuenta ni clave.
updated: 2026-12-23
---

Usa el catálogo de GTA6MODS en tu app, bot o sitio. Es gratis y no pide cuenta ni clave. Las direcciones de abajo empiezan con la dirección de este sitio.

## Feeds

Para lectores de feeds, en formato Atom, con hasta 30 elementos:

- Mods nuevos de un juego: [`/es/gta-6/feed.xml`](/es/gta-6/feed.xml)
- Mods nuevos de un creador: `/es/creators/{creator}/feed.xml`
- Noticias: [`/es/news/feed.xml`](/es/news/feed.xml)

## API

Solo de lectura, con respuestas en JSON:

- [`/api/v1/games`](/api/v1/games): juegos y categorías.
- [`/api/v1/tags`](/api/v1/tags): etiquetas.
- [`/api/v1/mods?game=gta-6&sort=rating`](/api/v1/mods?game=gta-6&sort=rating): mods, de 20 en 20. La página siguiente está en `next`.
- `/api/v1/mods/{game}/{mod}`: un mod, con versiones, enlaces, requisitos y el SHA-256 del archivo.

La lista acepta `game`, `category`, `tag`, `creator`, `sort` (`new`, `week`, `top`, `rating`, `featured`), `compat`, `source=open`, `source=github` y `mature=1`. Con `lang=es`, los nombres y las direcciones vienen en español. Sin `game`, `tag` ni `creator`, solo funciona el orden `new`, y `compat` y `source` se rechazan.

## Datos semanales

[`/api/v1/data`](/api/v1/data) abre la lista de archivos con todo el catálogo. Cada línea es un mod, con los mismos campos de la API. Un mod eliminado también sale de los archivos, casi siempre en una hora.

## Límites

- 60 consultas por minuto. La misma respuesta se guarda durante un minuto.
- Ante un error 429 o 503, espera los segundos que indica `Retry-After`. Un 503 puede significar que la API está en pausa hasta la medianoche UTC, para que el sitio siga en línea.
- Cada mod dice su clasificación en `contentRating`. La API solo muestra contenido para adultos con `mature=1`. Los datos semanales lo incluyen, marcado como `mature`.
- Pueden aparecer campos nuevos en cualquier momento. Si uno desaparece o cambia de sentido, la dirección pasa a ser `/api/v2`.

## Reglas

- Da crédito al creador y enlaza a la página del mod, que está en `url`.
- Los mods son de sus autores. Antes de publicar uno en otro lugar, respeta `permission`.
- Los datos del catálogo están bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Los textos y las imágenes de los autores siguen siendo suyos.
- Cuando un mod sale de GTA6MODS, quítalo también de tu copia.

## Contacto

¿Viste un problema o falta un campo? [Abre un issue](https://github.com/yurifp/6mods/issues). Para retirar un mod, usa la [solicitud de eliminación](/es/takedown).
