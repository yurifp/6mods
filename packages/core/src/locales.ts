/**
 * Idiomas do site. `code` vai no `lang` e no Intl; `path` vai na URL.
 * `reviewed` diz se uma pessoa que fala o idioma já conferiu os textos. Enquanto não, o rodapé avisa (ADR 0019).
 */
export const LOCALES = [
  { code: "en", path: "en", name: "English", reviewed: true },
  { code: "es", path: "es", name: "Español", reviewed: true },
  { code: "pt-BR", path: "pt-br", name: "Português", reviewed: true },
  { code: "fr", path: "fr", name: "Français", reviewed: false },
  { code: "de", path: "de", name: "Deutsch", reviewed: false },
  { code: "it", path: "it", name: "Italiano", reviewed: false },
  { code: "pl", path: "pl", name: "Polski", reviewed: false },
  { code: "tr", path: "tr", name: "Türkçe", reviewed: false },
  { code: "ru", path: "ru", name: "Русский", reviewed: false },
  { code: "ja", path: "ja", name: "日本語", reviewed: false },
  { code: "ko", path: "ko", name: "한국어", reviewed: false },
  { code: "zh-Hans", path: "zh-hans", name: "简体中文", reviewed: false },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];
export type LocalePath = (typeof LOCALES)[number]["path"];

export const DEFAULT_LOCALE: Locale = "en";

export const localeFromPath = (path: string | undefined): Locale | null =>
  LOCALES.find((locale) => locale.path === path)?.code ?? null;

export const pathFromLocale = (code: Locale): LocalePath =>
  LOCALES.find((locale) => locale.code === code)?.path ?? "en";

/** Idioma sem região nem escrita: "pt-BR" vira "pt", "zh-Hans" vira "zh". */
export const baseLanguage = (code: string): string => code.toLowerCase().split("-")[0] ?? "";

/** Escolhe o idioma pelo cabeçalho Accept-Language. `null` quando nada combina. */
export function negotiateLocale(header: string | null): Locale | null {
  if (!header) return null;
  const wanted = header
    .split(",")
    .map((part) => {
      const [tag = "", ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { tag: tag.toLowerCase(), q: q ? Number(q.slice(2)) : 1 };
    })
    .filter(({ tag, q }) => tag && q > 0)
    .sort((a, b) => b.q - a.q);
  for (const { tag } of wanted) {
    const match = LOCALES.find(({ code }) => baseLanguage(code) === baseLanguage(tag));
    if (match) return match.code;
  }
  return null;
}

/** Idioma de um prefixo que não é o nosso, como /pt, /es-MX, /zh e /zh-CN. `null` quando já é o nosso ou não é idioma. */
export const localeFromAlias = (segment: string): Locale | null =>
  !localeFromPath(segment) && /^[a-z]{2}(-[a-z]{4})?(-[a-z]{2})?$/i.test(segment) ? negotiateLocale(segment) : null;

export const isLocale = (value: unknown): value is Locale => LOCALES.some((locale) => locale.code === value);
