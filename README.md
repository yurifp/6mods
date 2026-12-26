# GTA6MODS

**English** · [Español](README.es.md) · [Português](README.pt-BR.md)

The interface of GTA6MODS, a community site to find mods, focused on GTA 6. It also covers GTA 5, in twelve languages.

**The site: [gta6mods.cloud](https://gta6mods.cloud)** · Interface preview: [gt6mods.netlify.app](https://gt6mods.netlify.app)

> **Preview.** Every mod, creator and number here is made up. This repository holds only the interface: accounts, submissions and moderation run on a server that is not part of it.

## What it does

- Browse by game, category, tag and creator, with sorting and filters.
- Search that ignores accents and upper case.
- Mature content stays hidden until you choose to see it.
- Works without JavaScript, on phones and on computers.
- A different mod is featured every day. [A job](.github/workflows/daily.yml) records each pick.

## Run it

You need Node 24 and [pnpm](https://pnpm.io/installation) 12.

```sh
pnpm i
pnpm dev
```

Open http://127.0.0.1:4321.

## Where things are

| Folder | What is there |
|---|---|
| `src/` | Pages, components and styles, in [Astro](https://astro.build) |
| `content/` | News and policies, one file per language |
| `packages/i18n/` | Interface texts |
| `packages/catalog/`, `data/` | Catalog of community mods, linked and credited, search and filters |
| `packages/core/` | Languages, addresses and SEO |

## What we don't accept

Game files, leaked builds or links to them.

## License

Code: [AGPL-3.0-or-later](LICENSE). Mods belong to their creators. The images are not covered by these licenses: see the [credits](public/photos/CREDITS.md).

GTA6MODS is an independent fan project. It is not affiliated with or endorsed by any game publisher. Game names are trademarks of their owners.
