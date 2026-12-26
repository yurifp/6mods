import {
  type CommentKind,
  decodeCursor,
  encodeCursor,
  type ListFilters,
  type Locale,
  levelOf,
  MAX_QUERY_LENGTH,
  type Sort,
} from "@6mods/core";
import data from "../../../data/catalog.json" with { type: "json" };
import type { CommentView, Creator, Db, ModCard, ModPage, Removed, Thread } from "./types.ts";

export * from "./daily.ts";
export type * from "./types.ts";

/** Mods da comunidade, só com link e crédito. No site completo, estas mesmas consultas vão ao banco. */
export const catalog = data as unknown as Db;

export const PAGE_SIZE = 20;
export const SEARCH_LIMIT = 30;
export const LOG_SIZE = 50;

export const loadGames = async (db: Db) => db.games;
export const loadTags = async (db: Db) => db.tags;

export function toCard({ mod, creator, images: [cover], versions: [latest] }: ModPage): ModCard {
  const { descriptionHtml, installHtml, ...summary } = mod;
  return {
    ...summary,
    creatorSlug: creator.slug,
    creatorName: creator.name,
    coverKey: cover?.bucketKey ?? null,
    coverAlt: cover?.alt ?? null,
    coverWidth: cover?.width ?? null,
    coverHeight: cover?.height ?? null,
    version: latest?.version.version ?? null,
  };
}

export interface ListScope {
  gameId?: number;
  categoryId?: number;
  creatorId?: number;
  tagId?: number;
  /** Verdadeiro: só mods que o criador não cadastrou aqui. Falso: só os cadastrados. */
  external?: boolean;
}
export interface ListInput {
  scope: ListScope;
  filters: ListFilters;
  /** Falso: mods 18+ não entram na lista. */
  mature: boolean;
  limit?: number;
}

const sortValue = (card: ModCard, sort: Sort) =>
  ({
    new: card.publishedAt,
    week: card.downloadsWeek,
    top: card.downloadsTotal,
    rating: card.ratingScore,
    stars: card.repoStars,
    featured: card.featuredAt,
  })[sort] ?? 0;

/** Uma página de mods, por cursor. */
export async function listMods(db: Db, { scope, filters, mature, limit = PAGE_SIZE }: ListInput) {
  const { sort, compat, openSource, github } = filters;
  const cursor = decodeCursor(filters.cursor);
  const rows = db.mods
    .filter(
      ({ mod, creator, tagIds }) =>
        (!scope.gameId || mod.gameId === scope.gameId) &&
        (!scope.categoryId || mod.categoryId === scope.categoryId) &&
        (!scope.creatorId || creator.id === scope.creatorId) &&
        (!scope.tagId || tagIds.includes(scope.tagId)) &&
        (mature || mod.contentRating === "general") &&
        (sort !== "featured" || mod.featuredAt !== null) &&
        (!compat.length || compat.includes(mod.compatLabel)) &&
        (!openSource || mod.openSource) &&
        (!github || mod.onGithub) &&
        (scope.external === undefined || mod.external === scope.external),
    )
    .map((page) => {
      const card = toCard(page);
      return { card, value: sortValue(card, sort) };
    })
    .filter(({ card, value }) => !cursor || value < cursor.value || (value === cursor.value && card.id < cursor.id))
    .sort((a, b) => b.value - a.value || b.card.id - a.card.id);
  const page = rows.slice(0, limit);
  const last = page.at(-1);
  return {
    items: page.map(({ card }) => card),
    next: rows.length > limit && last ? encodeCursor({ value: last.value, id: last.card.id }) : null,
  };
}

/** Quantos mods externos o jogo tem, e quantos deles são 18+. */
export async function countExternal(db: Db, gameId: number) {
  const own = db.mods.filter(({ mod }) => mod.external && mod.gameId === gameId);
  return { all: own.length, mature: own.filter(({ mod }) => mod.contentRating === "mature").length };
}

export const getMod = async (db: Db, gameId: number, slug: string): Promise<ModPage | null> =>
  db.mods.find(({ mod }) => mod.gameId === gameId && mod.slug === slug) ?? null;

export const getRemoved = async (db: Db, gameId: number, slug: string): Promise<Removed | null> =>
  db.removed.find((item) => item.gameId === gameId && item.slug === slug) ?? null;

export const getCreator = async (db: Db, slug: string): Promise<Creator | null> =>
  db.mods.find(({ creator }) => creator.slug === slug)?.creator ?? null;

/** Conversas de um mod, da mais nova para a mais antiga. Com `root`, só aquela. */
export function listThreads(
  { comments }: ModPage,
  kind: CommentKind,
  { root, before, limit = 10 }: { root?: number | undefined; before?: number | undefined; limit?: number } = {},
): { threads: Thread[]; before: number | null } {
  const views = comments
    .filter((row) => row.kind === kind)
    .map(
      ({ handle, role, xp, isModAuthor, ...row }): CommentView => ({
        ...row,
        // Sem contas, o apelido não leva a perfil nenhum.
        author: { handle, role, level: levelOf(xp), hasProfile: false, isModAuthor },
        reason: null,
        isOwn: false,
        replies: [],
      }),
    );
  for (const view of views) views.find((other) => other.id === view.parentId)?.replies.push(view);
  const found = views
    .filter((view) => !view.parentId && (!root || view.id === root) && (!before || view.id < before))
    .sort((a, b) => b.id - a.id);
  const page = found.slice(0, limit);
  return {
    threads: page.map((comment) => ({ comment, more: 0 })),
    before: found.length > limit ? (page.at(-1)?.id ?? null) : null,
  };
}

/** Minúsculas e sem acento, quebrado em palavras. */
const words = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) ?? [];

/** Cada palavra digitada precisa abrir alguma palavra do mod. Título pesa mais que criador, tag e resumo. */
export async function searchMods(db: Db, text: string, mature: boolean) {
  const terms = words(text.slice(0, MAX_QUERY_LENGTH)).slice(0, 8);
  if (!terms.length) return { items: [], hidden: 0, more: false };
  const found = db.mods
    .map((page) => {
      const { mod, creator, tagIds } = page;
      const tags = db.tags
        .filter((tag) => tagIds.includes(tag.id))
        .flatMap((tag) => Object.values(tag.labels).map((label) => label.name));
      const fields: [weight: number, words: string[]][] = [
        [10, words(mod.title)],
        [6, words(creator.name)],
        [4, words(tags.join(" "))],
        [2, words(mod.summary)],
      ];
      const scores = terms.map((term) =>
        fields.reduce((sum, [weight, list]) => sum + (list.some((word) => word.startsWith(term)) ? weight : 0), 0),
      );
      return { page, score: scores.includes(0) ? 0 : scores.reduce((sum, score) => sum + score, 0) };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.page.mod.id - a.page.mod.id);
  const all = found.slice(0, SEARCH_LIMIT).map(({ page }) => toCard(page));
  const items = mature ? all : all.filter((card) => card.contentRating === "general");
  return { items, hidden: all.length - items.length, more: found.length > SEARCH_LIMIT };
}

/** Mods que podem aparecer em buscadores. Os 18+ ficam de fora. */
export const sitemapMods = async (db: Db) =>
  db.mods
    .filter(({ mod }) => mod.contentRating === "general")
    .map(({ mod, creator }) => ({
      gameId: mod.gameId,
      slug: mod.slug,
      updatedAt: mod.updatedAt,
      creator: creator.slug,
      external: mod.external,
      summary: mod.summary,
    }));

/** Esta versão não tem fórum. */
export const sitemapTopics = async (
  _db: Db,
  _locale: Locale,
): Promise<{ id: number; board: string; title: string; updatedAt: number }[]> => [];

export const listPublicLog = async (db: Db, before?: number) =>
  db.log.filter((entry) => !before || entry.id < before).slice(0, LOG_SIZE);
