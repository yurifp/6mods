import { localeFromPath, urls } from "@6mods/core";
import { m } from "@6mods/i18n";
import type { APIRoute } from "astro";
import { findBySlug, getGames } from "../../../lib/catalog.ts";
import { feedResponse, modEntries } from "../../../lib/feed.ts";
import { notFound } from "../../../lib/request.ts";

/** Mods novos de um jogo. */
export const GET: APIRoute = async ({ params, locals, redirect }) => {
  if (!localeFromPath(params.locale)) return notFound();
  const { locale, db } = locals;
  const games = await getGames(db);
  const found = findBySlug(games, locale, params.game);
  if (!found) return notFound();
  const { slug, name } = found.item.labels[locale];
  if (found.moved) return redirect(urls.gameFeed(locale, slug), 301);
  return feedResponse(locals, {
    path: urls.gameFeed(locale, slug),
    page: urls.game(locale, slug),
    title: m.game_title({ game: name }, { locale }),
    subtitle: m.game_description({ game: name }, { locale }),
    entries: await modEntries(locals, games, { gameId: found.item.id }),
  });
};
