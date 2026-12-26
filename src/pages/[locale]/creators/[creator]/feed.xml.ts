import { getCreator } from "@6mods/catalog";
import { localeFromPath, urls } from "@6mods/core";
import { m } from "@6mods/i18n";
import type { APIRoute } from "astro";
import { getGames } from "../../../../lib/catalog.ts";
import { feedResponse, modEntries } from "../../../../lib/feed.ts";
import { notFound } from "../../../../lib/request.ts";

/** Mods novos de um criador, em todos os jogos. */
export const GET: APIRoute = async ({ params, locals }) => {
  if (!localeFromPath(params.locale)) return notFound();
  const { locale, db } = locals;
  const creator = await getCreator(db, params.creator ?? "");
  if (!creator) return notFound();
  return feedResponse(locals, {
    path: urls.creatorFeed(locale, creator.slug),
    page: urls.creator(locale, creator.slug),
    title: m.creator_title({ creator: creator.name }, { locale }),
    subtitle: m.creator_description({ creator: creator.name }, { locale }),
    entries: await modEntries(locals, await getGames(db), { creatorId: creator.id }),
  });
};
