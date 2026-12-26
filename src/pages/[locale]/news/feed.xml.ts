import { FEED_SIZE, urls } from "@6mods/core";
import { m } from "@6mods/i18n";
import type { APIRoute } from "astro";
import { listNews, localeParams } from "../../../lib/content.ts";
import { feedResponse } from "../../../lib/feed.ts";

export const prerender = true;
export const getStaticPaths = localeParams;

/** Notícias. Gerado no build, com os cabeçalhos em public/_headers. */
export const GET: APIRoute = async ({ locals }) => {
  const { locale, origin } = locals;
  const news = (await listNews(locale)).slice(0, FEED_SIZE);
  return feedResponse(locals, {
    path: urls.newsFeed(locale),
    page: urls.page(locale, "news"),
    title: m.news({}, { locale }),
    subtitle: m.news_description({}, { locale }),
    entries: news.map(({ entry: { data }, language, paths }) => ({
      url: origin + paths[locale],
      title: data.title,
      summary: data.description,
      language,
      published: data.date.getTime(),
      updated: (data.updated ?? data.date).getTime(),
    })),
  });
};
