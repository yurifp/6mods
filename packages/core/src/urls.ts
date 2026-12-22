import { type Locale, pathFromLocale } from "./locales.ts";

const join = (locale: Locale, ...parts: string[]) =>
  `/${[pathFromLocale(locale), ...parts.map(encodeURIComponent)].join("/")}`;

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
  creator: (locale: Locale, creator: string) => join(locale, "creators", creator),
  search: (locale: Locale, query?: string) =>
    join(locale, "search") + (query ? `?${new URLSearchParams({ q: query })}` : ""),
  /** Páginas com nome fixo: conta, envio, moderação e políticas. */
  page: (locale: Locale, ...parts: (string | number)[]) => join(locale, ...parts.map(String)),
  user: (locale: Locale, handle: string) => join(locale, "users", handle),
};

/** Nomes que nenhum jogo ou categoria pode usar como slug, porque são rotas. */
export const RESERVED_SLUGS = new Set([
  "about",
  "account",
  "api",
  "content-policy",
  "creators",
  "moderation",
  "mods",
  "news",
  "privacy",
  "report",
  "search",
  "sign-in",
  "submissions",
  "submit",
  "tags",
  "takedown",
  "terms",
  "transparency",
  "users",
  "welcome",
]);

/** Aceita só caminho deste site. Evita redirecionamento aberto. */
export function safeReturnPath(value: unknown, fallback = "/"): string {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  try {
    const base = "https://self.invalid";
    const url = new URL(value, base);
    // "/.//outro.site" passa pela origem, mas vira "//outro.site" depois de normalizado.
    return url.origin === base && !url.pathname.startsWith("//") ? url.pathname + url.search : fallback;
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
