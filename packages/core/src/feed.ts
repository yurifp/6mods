import type { Locale } from "./locales.ts";
import { escapeXml } from "./seo.ts";

// Atom 1.0 (RFC 4287), e não RSS 2.0: a data é a mesma do resto do site, o idioma vai em cada item, e a norma diz
// como escapar o texto. No RSS, cada leitor adivinha se o título é texto ou HTML (ADR 0021).

/** Itens de cada feed. */
export const FEED_SIZE = 30;
export const FEED_TYPE = "application/atom+xml";

export interface FeedEntry {
  /** Endereço completo da página. É também o identificador, que nunca muda. */
  url: string;
  title: string;
  summary: string;
  /** Idioma em que o item foi escrito. */
  language: string;
  author?: string;
  category?: string;
  published: number;
  updated: number;
}

export interface Feed {
  /** Endereço completo do próprio feed. */
  url: string;
  /** Página que mostra a mesma lista. */
  page: string;
  title: string;
  subtitle: string;
  language: Locale;
  author: string;
  entries: FeedEntry[];
}

const date = (time: number) => new Date(time).toISOString();
const tag = (name: string, text: string) => `<${name}>${escapeXml(text)}</${name}>`;
const author = (name: string) => `<author>${tag("name", name)}</author>`;

/** `now` só vale para o feed vazio: a norma pede uma data mesmo sem item. */
export function atom({ url, page, title, subtitle, language, author: owner, entries }: Feed, now = Date.now()): string {
  const updated = entries.length ? Math.max(...entries.map((entry) => entry.updated)) : now;
  const items = entries.map((entry) =>
    [
      `<entry xml:lang="${escapeXml(entry.language)}">`,
      tag("id", entry.url),
      tag("title", entry.title),
      `<link rel="alternate" type="text/html" href="${escapeXml(entry.url)}"/>`,
      tag("published", date(entry.published)),
      tag("updated", date(entry.updated)),
      ...(entry.author ? [author(entry.author)] : []),
      ...(entry.category ? [`<category term="${escapeXml(entry.category)}"/>`] : []),
      tag("summary", entry.summary),
      "</entry>",
    ].join(""),
  );
  const head = [
    tag("id", url),
    tag("title", title),
    tag("subtitle", subtitle),
    `<link rel="self" type="${FEED_TYPE}" href="${escapeXml(url)}"/>`,
    `<link rel="alternate" type="text/html" href="${escapeXml(page)}"/>`,
    tag("updated", date(updated)),
    author(owner),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${language}">\n${[...head, ...items].join("\n")}\n</feed>\n`;
}
