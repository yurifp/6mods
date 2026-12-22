import type { Locale } from "@6mods/core";

const UNITS = [
  ["gigabyte", 1024 ** 3],
  ["megabyte", 1024 ** 2],
  ["kilobyte", 1024],
] as const;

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
  /** Como o Windows conta: 1 MB são 1.024 KB. */
  size: (locale: Locale, bytes: number) => {
    const [unit, factor] = UNITS.find(([, size]) => bytes >= size) ?? (["byte", 1] as const);
    return new Intl.NumberFormat(locale, { style: "unit", unit, maximumFractionDigits: 1 }).format(bytes / factor);
  },
  percent: (locale: Locale, value: number) => new Intl.NumberFormat(locale, { style: "percent" }).format(value),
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
