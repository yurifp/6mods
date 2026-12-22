import { type Game, getMod, getRemoved, type ModPage } from "@6mods/catalog";
import { type Locale, localeFromPath } from "@6mods/core";
import type { AstroGlobal } from "astro";
import { findBySlug, getGames } from "./catalog.ts";
import { notFound } from "./request.ts";

type Path = (locale: Locale, game: string, mod: string) => string;
type Removed = NonNullable<Awaited<ReturnType<typeof getRemoved>>>;
export type FoundMod = { game: Game; page: ModPage; removed: null } | { game: Game; page: null; removed: Removed };

/** O mod do endereço, ou a resposta pronta quando a página não existe ou mudou de nome. */
export async function findMod(
  { params, locals, redirect }: Pick<AstroGlobal, "params" | "locals" | "redirect">,
  path: Path,
): Promise<FoundMod | Response> {
  if (!localeFromPath(params.locale)) return notFound();
  const { locale, db } = locals;
  const found = findBySlug(await getGames(db), locale, params.game);
  if (!found) return notFound();
  const game = found.item;
  const slug = params.mod ?? "";
  const page = await getMod(db, game.id, slug);
  const removed = page ? null : await getRemoved(db, game.id, slug);
  if (!page && !removed) return notFound();
  if (found.moved) return redirect(path(locale, game.labels[locale].slug, slug), 301);
  return page ? { game, page, removed: null } : { game, page: null, removed: removed as Removed };
}
