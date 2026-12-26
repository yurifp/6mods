import type { Locale } from "@6mods/core";

/**
 * Criar um formatador custa dezenas de microssegundos, e uma lista usa centenas deles: cada um é criado uma vez por
 * idioma e fica guardado.
 */
function perLocale<T>(create: (locale: Locale) => T): (locale: Locale) => T {
  const made = new Map<Locale, T>();
  return (locale) => {
    let formatter = made.get(locale);
    if (!formatter) {
      formatter = create(locale);
      made.set(locale, formatter);
    }
    return formatter;
  };
}
const numbers = (options?: Intl.NumberFormatOptions) => perLocale((locale) => new Intl.NumberFormat(locale, options));
const dates = (options: Intl.DateTimeFormatOptions) =>
  perLocale((locale) => new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }));
const sizes = (unit: string) => numbers({ style: "unit", unit, maximumFractionDigits: 1 });

const plain = numbers();
const oneDecimal = numbers({ minimumFractionDigits: 1, maximumFractionDigits: 1 });
const percents = numbers({ style: "percent" });
const days = dates({ day: "numeric", month: "short", year: "numeric" });
const moments = dates({ dateStyle: "medium", timeStyle: "short" });
const months = dates({ month: "short", year: "numeric" });
const languages = perLocale(
  (locale) => new Intl.DisplayNames(locale, { type: "language", languageDisplay: "standard" }),
);
const spans = perLocale((locale) => new Intl.RelativeTimeFormat(locale, { numeric: "auto" }));
/** Do maior para o menor. Um mês e um ano são aproximados: o dia certo está na data por extenso. */
const SPANS = [
  [31_536_000_000, "year"],
  [2_592_000_000, "month"],
  [86_400_000, "day"],
  [3_600_000, "hour"],
  [60_000, "minute"],
] as const;
const BYTES = [1, sizes("byte")] as const;
const UNITS = [
  [1024 ** 3, sizes("gigabyte")],
  [1024 ** 2, sizes("megabyte")],
  [1024, sizes("kilobyte")],
] as const;

/** Números, datas e tamanhos no formato do idioma. */
export const format = {
  number: (locale: Locale, value: number) => plain(locale).format(value),
  rating: (locale: Locale, value: number) => oneDecimal(locale).format(value),
  date: (locale: Locale, time: number) => days(locale).format(time),
  dateTime: (locale: Locale, time: number) => `${moments(locale).format(time)} UTC`,
  month: (locale: Locale, time: number) => months(locale).format(time),
  /** Como o Windows conta: 1 MB são 1.024 KB. */
  size: (locale: Locale, bytes: number) => {
    const [factor, unit] = UNITS.find(([size]) => bytes >= size) ?? BYTES;
    return unit(locale).format(bytes / factor);
  },
  /** Há quanto tempo foi: "há 3 horas", "ontem", "agora". */
  ago: (locale: Locale, time: number, now = Date.now()) => {
    const past = Math.max(0, now - time);
    const [size, unit] = SPANS.find(([length]) => past >= length) ?? [1_000, "second"];
    return spans(locale).format(unit === "second" ? 0 : -Math.floor(past / size), unit);
  },
  percent: (locale: Locale, value: number) => percents(locale).format(value),
  language: (locale: Locale, code: string) => languages(locale).of(code.split("-")[0] ?? code) ?? code,
};

/**
 * Quebra um texto em volta de uma variável que vira elemento (link, negrito).
 * A ordem das palavras continua sendo decisão de cada idioma.
 */
export function around(text: (slot: string) => string): [before: string, after: string] {
  const [before = "", after = ""] = text("\u0000").split("\u0000");
  return [before, after];
}

/**
 * O mesmo com várias variáveis: os pedaços do texto na ordem do idioma, e cada variável como `{ slot }`.
 * Serve para frase com mais de um nome em destaque, sem HTML dentro do texto.
 */
export function pieces<Slot extends string>(
  slots: readonly Slot[],
  text: (values: Record<Slot, string>) => string,
): (string | { slot: Slot })[] {
  const marks = Object.fromEntries(slots.map((slot, index) => [slot, `\u0000${index}\u0000`])) as Record<Slot, string>;
  return text(marks)
    .split("\u0000")
    .flatMap((part, index): (string | { slot: Slot })[] => {
      if (index % 2 === 0) return part ? [part] : [];
      const slot = slots[Number(part)];
      return slot ? [{ slot }] : [];
    });
}
