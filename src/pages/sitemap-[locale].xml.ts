import { sitemapMods } from "@6mods/catalog";
import { localeFromPath, type SitemapEntry, sitemap, urls } from "@6mods/core";
import type { APIRoute } from "astro";
import { getGames } from "../lib/catalog.ts";
import { listNews, PAGES } from "../lib/content.ts";
import { notFound } from "../lib/request.ts";

export const GET: APIRoute = async ({ params, locals }) => {
  const locale = localeFromPath(params.locale);
  if (!locale) return notFound();
  const { db, origin } = locals;
  const [games, mods] = await Promise.all([getGames(db), sitemapMods(db)]);
  const entries: SitemapEntry[] = [{ path: urls.home }];
  for (const game of games) {
    entries.push({ path: (l) => urls.game(l, game.labels[l].slug) });
    for (const category of game.categories) {
      if (category.modsCount > category.matureCount) {
        entries.push({ path: (l) => urls.category(l, game.labels[l].slug, category.labels[l].slug) });
      }
    }
    for (const mod of mods.filter((item) => item.gameId === game.id)) {
      entries.push({ path: (l) => urls.mod(l, game.labels[l].slug, mod.slug), updatedAt: mod.updatedAt });
    }
  }
  for (const creator of new Set(mods.map((mod) => mod.creator)))
    entries.push({ path: (l) => urls.creator(l, creator) });
  for (const page of [...PAGES, "news", "takedown", "transparency"]) entries.push({ path: (l) => urls.page(l, page) });
  for (const { entry, paths } of await listNews(locale)) {
    entries.push({ path: (l) => paths[l], updatedAt: (entry.data.updated ?? entry.data.date).getTime() });
  }
  return new Response(sitemap(origin, locale, entries), {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
};
