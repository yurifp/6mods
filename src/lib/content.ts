import { type CollectionEntry, getCollection } from "astro:content";
import { DEFAULT_LOCALE, LOCALES, type Locale, localeFromPath, pathFromLocale, urls } from "@6mods/core";
import { SITE } from "../site.ts";
import { alternates } from "./request.ts";

/** Páginas institucionais. O nome é a pasta em content/pages e o endereço no site. */
export const PAGES = ["about", "content-policy", "terms", "privacy", "developers"] as const;
export type PageName = (typeof PAGES)[number];

/** Uma versão estática por idioma. */
export const localeParams = () => LOCALES.map(({ path }) => ({ params: { locale: path } }));

/** Texto no idioma pedido ou, se ainda não foi traduzido, em inglês (ADR 0003). */
function pick<T extends { id: string }>(entries: T[], key: string, locale: Locale): T {
  const find = (l: Locale) => entries.find(({ id }) => id === `${key}/${pathFromLocale(l)}`);
  const entry = find(locale) ?? find(DEFAULT_LOCALE);
  if (!entry) throw new Error(`Falta a versão em inglês de ${key} em content/`);
  return entry;
}
/** Idiomas em que o texto existe de verdade. Os buscadores só recebem estes. */
const languagesOf = (entries: { id: string }[], key: string) =>
  LOCALES.filter(({ path }) => entries.some(({ id }) => id === `${key}/${path}`)).map(({ code }) => code);
/** Idioma em que o texto está escrito. */
const languageOf = ({ id }: { id: string }) => localeFromPath(id.split("/")[1]) ?? DEFAULT_LOCALE;

export async function getPage(name: PageName, locale: Locale) {
  const all = await getCollection("pages");
  const entry = pick(all, name, locale);
  return { entry, language: languageOf(entry), languages: languagesOf(all, name) };
}

const escaped = (text: string) => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);
/**
 * O texto pronto, com o contato de `SITE.contact` no lugar de `{{name|aviso}}` e `{{email|aviso}}`. Sem contato, o
 * rascunho mostra o aviso, e o build para se a página já não for rascunho.
 */
export const withContact = ({ id, data, rendered }: CollectionEntry<"pages">): string =>
  (rendered?.html ?? "").replace(/\{\{(name|email)\|([^}]+)\}\}/g, (_, field: "name" | "email", missing: string) => {
    const value = SITE.contact[field];
    if (value === null && !data.draft) throw new Error(`Falta SITE.contact.${field}, usado em content/pages/${id}`);
    if (value === null) return `<strong>${missing}</strong>`;
    return field === "email" ? `<a href="mailto:${escaped(value)}">${escaped(value)}</a>` : escaped(value);
  });

export interface News {
  entry: CollectionEntry<"news">;
  language: Locale;
  languages: Locale[];
  /** Endereço em cada idioma. */
  paths: ReturnType<typeof alternates>;
}

/** Notícias de um idioma, da mais nova para a mais antiga. */
export async function listNews(locale: Locale): Promise<News[]> {
  const all = await getCollection("news");
  const keys = [...new Set(all.map(({ id }) => id.split("/")[0] ?? ""))].sort();
  return keys
    .map((key) => {
      const entry = pick(all, key, locale);
      const paths = alternates((l) => urls.page(l, "news", pick(all, key, l).data.slug));
      return { entry, language: languageOf(entry), languages: languagesOf(all, key), paths };
    })
    .sort((a, b) => b.entry.data.date.getTime() - a.entry.data.date.getTime());
}
