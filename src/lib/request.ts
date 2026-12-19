import { isLocale, LOCALES, type Locale } from "@6mods/core";

/** Caminho da mesma página em cada idioma. */
export type Alternates = Record<Locale, string>;

export const alternates = (path: (locale: Locale) => string) =>
  Object.fromEntries(LOCALES.map(({ code }) => [code, path(code)])) as Alternates;

export const cookieNames = { locale: "locale", mature: "mature" } as const;

export const localeFromCookie = (value: string | undefined) => (isLocale(value) ? value : null);

/** Arquivos enviados e amostras. No M3 passa a apontar para o domínio de arquivos. */
export const mediaUrl = (key: string) => `/${key}`;

/** Resposta vazia: o Astro mostra a página 404 no idioma certo. */
export const notFound = () => new Response(null, { status: 404 });
