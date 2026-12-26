import type { Category, Db, Game, Tag } from "@6mods/catalog";
import { countExternal, loadGames, loadTags } from "@6mods/catalog";
import type { Locale } from "@6mods/core";
import { SITE } from "../site.ts";

const TTL = 5 * 60 * 1000;

/**
 * Guarda na memória do Worker: jogos, categorias e tags mudam pouco e entram em toda página.
 * Só o resultado pronto é guardado. O Workers não deixa uma requisição esperar a consulta de outra.
 */
export function cached<T>(load: (db: Db) => Promise<T>, ttl = TTL) {
  let entry: { value: T; expires: number } | undefined;
  return async (db: Db): Promise<T> => {
    if (entry && entry.expires > Date.now()) return entry.value;
    const value = await load(db);
    entry = { value, expires: Date.now() + ttl };
    return value;
  };
}

export const getGames = cached<Game[]>(loadGames);
export const getTags = cached<Tag[]>(loadTags);
/** Mods externos do jogo em destaque, o único que os tem. */
export const countOutside = cached(async (db) => {
  const game = (await getGames(db)).find((item) => item.key === SITE.featuredGame);
  return game ? countExternal(db, game.id) : { all: 0, mature: 0 };
});

/** Acha pelo slug do idioma atual. Se o slug for de outro idioma, `moved` pede redirecionamento. */
export function findBySlug<T extends Category | Game | Tag>(items: T[], locale: Locale, slug: string | undefined) {
  const own = items.find((item) => item.labels[locale].slug === slug);
  if (own) return { item: own, moved: false };
  const other = items.find((item) => Object.values(item.labels).some((label) => label.slug === slug));
  return other ? { item: other, moved: true } : null;
}

export const countMods = (categories: Category[], mature: boolean) =>
  categories.reduce((sum, item) => sum + item.modsCount - (mature ? 0 : item.matureCount), 0);
export const countMature = (categories: Category[]) => categories.reduce((sum, item) => sum + item.matureCount, 0);
