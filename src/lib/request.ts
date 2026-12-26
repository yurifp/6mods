import { isLocale, LOCALES, type Locale } from "@6mods/core";

/** Caminho da mesma página em cada idioma. */
export type Alternates = Record<Locale, string>;

export const alternates = (path: (locale: Locale) => string) =>
  Object.fromEntries(LOCALES.map(({ code }) => [code, path(code)])) as Alternates;

export const cookieNames = { locale: "locale", mature: "mature", wrote: "wrote" } as const;

export const localeFromCookie = (value: string | undefined) => (isLocale(value) ? value : null);

/** Começo do nome de todo cookie de conta. */
export const COOKIE_PREFIX = "6mods";
/** Visita sem conta não carrega nada de login. */
export const hasSessionCookie = (request: Request) =>
  new RegExp(`(?:^|;\\s*)(?:__Secure-)?${COOKIE_PREFIX}\\.session_token=`).test(request.headers.get("cookie") ?? "");

/** Escreveu algo há pouco: quer ver o resultado, e não a página guardada antes dele. */
export const hasJustWritten = (request: Request) =>
  new RegExp(`(?:^|;\\s*)${cookieNames.wrote}=`).test(request.headers.get("cookie") ?? "");

/**
 * Filtro 18+ ligado. O site e o cache de páginas perguntam aqui: se cada um lesse o cookie de um jeito, um cookie
 * escrito de outra forma poria a página adulta no cache de todos.
 */
export const seesMature = (request: Request) =>
  new RegExp(`(?:^|;\\s*)${cookieNames.mature}=1\\s*(?:;|$)`).test(request.headers.get("cookie") ?? "");

/** Resposta vazia: o Astro mostra a página 404 no idioma certo. */
export const notFound = () => new Response(null, { status: 404 });
