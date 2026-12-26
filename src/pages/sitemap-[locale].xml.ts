import { sitemapMods, sitemapTopics } from "@6mods/catalog";
import { localeFromPath, type SitemapEntry, sitemap, urls } from "@6mods/core";
import type { APIRoute } from "astro";
import { countMods, getGames } from "../lib/catalog.ts";
import { getPage, listNews, PAGES } from "../lib/content.ts";
import { indexedLanguages } from "../lib/external.ts";
import { hasForum, hasGarage } from "../lib/menu.ts";
import { notFound } from "../lib/request.ts";

export const GET: APIRoute = async ({ params, locals }) => {
  const locale = localeFromPath(params.locale);
  if (!locale) return notFound();
  const { db, origin } = locals;
  const [games, mods, topics] = await Promise.all([getGames(db), sitemapMods(db), sitemapTopics(db, locale)]);
  const entries: SitemapEntry[] = [{ path: urls.home }];
  for (const game of games) {
    entries.push({ path: (l) => urls.game(l, game.labels[l].slug) });
    for (const category of game.categories) {
      if (countMods([category], false) > 0) {
        entries.push({ path: (l) => urls.category(l, game.labels[l].slug, category.labels[l].slug) });
      }
    }
    for (const mod of mods.filter((item) => item.gameId === game.id)) {
      entries.push({
        path: (l) => urls.mod(l, game.labels[l].slug, mod.slug),
        languages: indexedLanguages(mod),
        updatedAt: mod.updatedAt,
      });
    }
  }
  // Quem tem um mod só fica de fora: a página dele repete a do mod e pede "noindex".
  const seen = new Set<string>();
  const several = new Set<string>();
  for (const { creator } of mods) (seen.has(creator) ? several : seen).add(creator);
  for (const creator of several) entries.push({ path: (l) => urls.creator(l, creator) });
  for (const page of ["external", "news", "takedown", "transparency"])
    entries.push({ path: (l) => urls.page(l, page) });
  for (const page of PAGES) {
    const { languages } = await getPage(page, locale);
    entries.push({ path: (l) => urls.page(l, page), languages });
  }
  for (const { entry, languages, paths } of await listNews(locale)) {
    entries.push({ path: (l) => paths[l], languages, updatedAt: (entry.data.updated ?? entry.data.date).getTime() });
  }
  entries.push({ path: urls.cheats });
  if (hasGarage)
    for (const part of [undefined, "cars", "map"] as const) entries.push({ path: (l) => urls.garage(l, part) });
  if (hasForum) entries.push({ path: (l) => urls.page(l, "forum") });
  for (const board of new Set(topics.map((topic) => topic.board))) entries.push({ path: (l) => urls.forum(l, board) });
  for (const topic of topics)
    entries.push({ path: (l) => urls.topic(l, topic), languages: [locale], updatedAt: topic.updatedAt });
  return new Response(sitemap(origin, locale, entries), {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
};
