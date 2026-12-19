import type { Locale } from "@6mods/core";

/** Números, datas e tamanhos no formato do idioma. */
export const format = {
  number: (locale: Locale, value: number) => new Intl.NumberFormat(locale).format(value),
  rating: (locale: Locale, value: number) =>
    new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value),
  date: (locale: Locale, time: number) =>
    new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(time),
  dateTime: (locale: Locale, time: number) =>
    `${new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(time)} UTC`,
  month: (locale: Locale, time: number) =>
    new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(time),
  size: (locale: Locale, bytes: number) =>
    new Intl.NumberFormat(locale, { style: "unit", unit: "megabyte", maximumFractionDigits: 1 }).format(bytes / 1e6),
  language: (locale: Locale, code: string) =>
    new Intl.DisplayNames(locale, { type: "language", languageDisplay: "standard" }).of(code.split("-")[0] ?? code) ??
    code,
};

/**
 * Quebra um texto em volta de uma variável que vira elemento (link, negrito).
 * A ordem das palavras continua sendo decisão de cada idioma.
 */
export function around(text: (slot: string) => string): [before: string, after: string] {
  const [before = "", after = ""] = text("\u0000").split("\u0000");
  return [before, after];
}
