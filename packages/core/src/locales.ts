/** Idiomas do site. `code` vai no `lang` e no Intl; `path` vai na URL. */
export const LOCALES = [
  { code: "en", path: "en", name: "English" },
  { code: "es", path: "es", name: "Español" },
  { code: "pt-BR", path: "pt-br", name: "Português" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];
export type LocalePath = (typeof LOCALES)[number]["path"];

export const DEFAULT_LOCALE: Locale = "en";

export const localeFromPath = (path: string | undefined): Locale | null =>
  LOCALES.find((locale) => locale.path === path)?.code ?? null;

export const pathFromLocale = (code: Locale): LocalePath =>
  LOCALES.find((locale) => locale.code === code)?.path ?? "en";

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
    const language = tag.split("-")[0];
    const match = LOCALES.find((locale) => locale.code.toLowerCase().split("-")[0] === language);
    if (match) return match.code;
  }
  return null;
}

export const isLocale = (value: unknown): value is Locale => LOCALES.some((locale) => locale.code === value);
