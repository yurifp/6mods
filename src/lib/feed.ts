import { type Game, type ListScope, listMods } from "@6mods/catalog";
import { atom, FEED_SIZE, FEED_TYPE, type FeedEntry, filterParams, parseFilters, urls } from "@6mods/core";
import { SITE } from "../site.ts";

/** O que muda de um feed para outro. Os caminhos são deste site. */
interface FeedInfo {
  path: string;
  /** Página com a mesma lista. */
  page: string;
  title: string;
  subtitle: string;
  entries: FeedEntry[];
}

export function feedResponse({ locale, origin }: App.Locals, { path, page, title, subtitle, entries }: FeedInfo) {
  const feed = { title: `${title} | ${SITE.name}`, subtitle, language: locale, author: SITE.name, entries };
  return new Response(atom({ ...feed, url: origin + path, page: origin + page }), {
    headers: { "Content-Type": `${FEED_TYPE}; charset=utf-8` },
  });
}

/**
 * Os mods mais novos no ar. Mod 18+ nunca entra, nem para quem ligou o filtro: o leitor de feed não mostra aviso, e o
 * endereço pode ser de outra pessoa.
 */
export async function modEntries(
  { db, locale, origin }: App.Locals,
  games: Game[],
  scope: ListScope,
): Promise<FeedEntry[]> {
  const filters = parseFilters(filterParams({}));
  const { items } = await listMods(db, { scope, filters, mature: false, limit: FEED_SIZE });
  return items.flatMap((mod) => {
    const game = games.find(({ id }) => id === mod.gameId);
    const category = game?.categories.find(({ id }) => id === mod.categoryId)?.labels[locale].name;
    if (!game) return [];
    return {
      url: origin + urls.mod(locale, game.labels[locale].slug, mod.slug),
      title: mod.title,
      summary: mod.summary,
      language: mod.originalLocale,
      author: mod.creatorName,
      ...(category && { category }),
      published: mod.publishedAt ?? mod.updatedAt,
      updated: mod.updatedAt,
    };
  });
}
