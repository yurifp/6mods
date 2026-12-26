import { type Locale, pathFromLocale } from "./locales.ts";

const join = (locale: Locale, ...parts: string[]) =>
  `/${[pathFromLocale(locale), ...parts.map(encodeURIComponent)].join("/")}`;

/** Parte do endereço: minúsculas, sem acento. Título em outro alfabeto vira `fallback`. */
export function slugify(value: string, fallback = "mod"): string {
  const slug = value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/, "");
  return slug || fallback;
}

/** Parte do endereço com número e nome. O número basta para achar; o nome é para a pessoa reconhecer. */
const numbered = (id: number, name: string) => [id, slugify(name, "")].filter(Boolean).join("-");
/** Número da coleção no endereço, com o nome certo ou não. */
export const collectionId = (key: string | undefined): number | null => {
  const match = /^([1-9]\d{0,9})(?:-|$)/.exec(key ?? "");
  return match ? Number(match[1]) : null;
};
/** Número do tópico no endereço, do mesmo jeito. */
export const topicId = collectionId;

/** Único lugar que sabe montar endereço de página. */
export const urls = {
  home: (locale: Locale) => join(locale),
  game: (locale: Locale, game: string) => join(locale, game),
  category: (locale: Locale, game: string, category: string) => join(locale, game, category),
  tag: (locale: Locale, game: string, tag: string) => join(locale, game, "tags", tag),
  mod: (locale: Locale, game: string, mod: string) => join(locale, game, "mods", mod),
  /** Conversas de um mod: comentários ou relatos de bug. */
  board: (locale: Locale, game: string, mod: string, kind: "comment" | "bug") =>
    join(locale, game, "mods", mod, kind === "bug" ? "bugs" : "comments"),
  /** Garagem do Cutscene Hub, dentro do GTA 5: os mods, os carros ou o mapa (ADR 0025). */
  garage: (locale: Locale, part?: "cars" | "map") => join(locale, "gta-5", "garage", ...(part ? [part] : [])),
  /** Códigos do GTA 6, para copiar no controle. */
  cheats: (locale: Locale) => join(locale, "gta-6", "cheats"),
  creator: (locale: Locale, creator: string) => join(locale, "creators", creator),
  search: (locale: Locale, query?: string) =>
    join(locale, "search") + (query ? `?${new URLSearchParams({ q: query })}` : ""),
  /** Páginas com nome fixo: conta, envio, moderação e políticas. */
  page: (locale: Locale, ...parts: (string | number)[]) => join(locale, ...parts.map(String)),
  user: (locale: Locale, handle: string) => join(locale, "users", handle),
  /** Uma coleção, ou uma página dela, como `edit`. */
  collection: (locale: Locale, collection: { id: number; name: string }, ...parts: string[]) =>
    join(locale, "collections", numbered(collection.id, collection.name), ...parts),
  /** O fórum inteiro ou um quadro dele. */
  forum: (locale: Locale, board?: string) => join(locale, "forum", ...(board ? [board] : [])),
  topic: (locale: Locale, topic: { id: number; board: string; title: string }) =>
    join(locale, "forum", topic.board, numbered(topic.id, topic.title)),
  /** Feeds (ADR 0021): mods novos de um jogo ou de um criador, e notícias. */
  gameFeed: (locale: Locale, game: string) => join(locale, game, "feed.xml"),
  creatorFeed: (locale: Locale, creator: string) => join(locale, "creators", creator, "feed.xml"),
  newsFeed: (locale: Locale) => join(locale, "news", "feed.xml"),
};

/** Nomes que nenhum jogo ou categoria pode usar como slug, porque são rotas. */
export const RESERVED_SLUGS = new Set([
  "about",
  "account",
  "api",
  "cheats",
  "collections",
  "content-policy",
  "creators",
  "developers",
  "external",
  "forum",
  "garage",
  "moderation",
  "mods",
  "news",
  "privacy",
  "report",
  "search",
  "sign-in",
  "sign-up",
  "submissions",
  "submit",
  "tags",
  "takedown",
  "terms",
  "transparency",
  "users",
  "welcome",
]);

/** Aceita só caminho deste site, com o ponto da página (#) se houver. Evita redirecionamento aberto. */
export function safeReturnPath(value: unknown, fallback = "/"): string {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  try {
    const base = "https://self.invalid";
    const url = new URL(value, base);
    // "/.//outro.site" passa pela origem, mas vira "//outro.site" depois de normalizado.
    return url.origin === base && !url.pathname.startsWith("//") ? url.pathname + url.search + url.hash : fallback;
  } catch {
    return fallback;
  }
}

/** Aceita só `https` para link externo. */
export function safeExternalUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}
