---
title: For developers
description: Feeds, a read-only API and weekly data from the GTA6MODS catalog. Free, with no account and no key.
updated: 2026-12-23
---

Use the GTA6MODS catalog in your app, bot or site. It is free and needs no account and no key. The addresses below start with the address of this site.

## Feeds

For feed readers, in Atom format, with up to 30 items:

- New mods for a game: [`/en/gta-6/feed.xml`](/en/gta-6/feed.xml)
- New mods by a creator: `/en/creators/{creator}/feed.xml`
- News: [`/en/news/feed.xml`](/en/news/feed.xml)

## API

Read only, with answers in JSON:

- [`/api/v1/games`](/api/v1/games): games and categories.
- [`/api/v1/tags`](/api/v1/tags): tags.
- [`/api/v1/mods?game=gta-6&sort=rating`](/api/v1/mods?game=gta-6&sort=rating): mods, 20 at a time. The next page is in `next`.
- `/api/v1/mods/{game}/{mod}`: one mod, with versions, links, requirements and the SHA-256 of the file.

The list takes `game`, `category`, `tag`, `creator`, `sort` (`new`, `week`, `top`, `rating`, `featured`), `compat`, `source=open`, `source=github` and `mature=1`. With `lang=es`, names and addresses come in Spanish. Without `game`, `tag` or `creator`, only the `new` order works, and `compat` and `source` are refused.

## Weekly data

[`/api/v1/data`](/api/v1/data) opens the list of files with the whole catalog. Each line is a mod, with the same fields as the API. A removed mod leaves the files too, usually within an hour.

## Limits

- 60 requests per minute. The same answer is kept for one minute.
- On a 429 or 503 error, wait for the number of seconds in `Retry-After`. A 503 can mean that the API is paused until midnight UTC, so the site stays up.
- Every mod says its rating in `contentRating`. The API only shows mature content with `mature=1`. The weekly data includes it, marked as `mature`.
- New fields can appear at any time. If one disappears or changes meaning, the address becomes `/api/v2`.

## Rules

- Credit the creator and link to the mod’s page, which is in `url`.
- Mods belong to their authors. Before publishing one somewhere else, follow `permission`.
- Catalog data is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Texts and images by the authors stay theirs.
- When a mod leaves GTA6MODS, take it out of your copy too.

## Contact

Found a problem or missing a field? [Open an issue](https://github.com/yurifp/6mods/issues). To have a mod taken down, use the [removal request](/en/takedown).
