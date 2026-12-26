import { type ListScope, listMods, type Tag } from "@6mods/catalog";
import { filterParams, type ListFilters, parseFilters } from "@6mods/core";
import { getTags } from "./catalog.ts";

/** Lê os filtros da URL e busca a página da lista. */
export async function loadListing(locals: App.Locals, url: URL, scope: ListScope) {
  const filters = parseFilters(url.searchParams);
  const tags = await getTags(locals.db);
  const tag = scope.tagId ? undefined : tags.find((item) => item.key === url.searchParams.get("tag"));
  const active = filters.compat.length + Number(filters.openSource) + Number(filters.github) + Number(Boolean(tag));
  const page = await listMods(locals.db, {
    scope: tag ? { ...scope, tagId: tag.id } : scope,
    filters,
    mature: locals.mature,
  });
  return {
    ...page,
    filters,
    tags,
    tag,
    /** Quantos filtros estão ligados, sem contar a ordem. */
    active,
    /** Filtro e ordem repetem conteúdo: só a lista padrão e sua paginação vão para buscadores. */
    noindex: active > 0 || filters.sort !== "new",
    query: filters.cursor ? `?${filterParams({ cursor: filters.cursor })}` : "",
    link: (change: Partial<ListFilters>) => listingQuery({ ...filters, ...change }, tag),
  };
}

export type ListingData = Awaited<ReturnType<typeof loadListing>>;

function listingQuery(filters: ListFilters, tag: Tag | undefined) {
  const params = filterParams(filters);
  if (tag) params.set("tag", tag.key);
  const text = params.toString();
  return text ? `?${text}` : "";
}
