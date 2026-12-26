import { LOCALES, type Locale } from "./locales.ts";

/** O que o XML 1.0 não aceita nem escapado: caracteres de controle e metade solta de um emoji. */
const NOT_XML = /[^\t\n\r\u{20}-\u{D7FF}\u{E000}-\u{FFFD}\u{10000}-\u{10FFFF}]/gu;
export const escapeXml = (text: string) =>
  text.replace(NOT_XML, "").replace(/[<>&'"]/g, (char) => `&#${char.charCodeAt(0)};`);

/** Endereço público configurado, ou `null` quando o site não deve aparecer em buscadores. */
export function siteOrigin(value: string | undefined): string | null {
  if (!value) return null;
  const url = new URL(value);
  return url.origin;
}

/** Sem endereço público, ninguém rastreia: é prévia ou cópia local. */
export function robotsTxt(origin: string | null): string {
  if (!origin) return "User-agent: *\nDisallow: /\n";
  // Cada combinação de filtro custa leitura no banco e repete conteúdo.
  const blocked = ["/api/", "/*/search", "/*?*sort=", "/*?*compat=", "/*?*source=", "/*?*tag="];
  return `User-agent: *\n${blocked.map((path) => `Disallow: ${path}`).join("\n")}\n\nSitemap: ${origin}/sitemap.xml\n`;
}

export const sitemapIndex = (origin: string): string =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${LOCALES.map(
    ({ path }) => `<sitemap><loc>${origin}/sitemap-${path}.xml</loc></sitemap>`,
  ).join("")}</sitemapindex>\n`;

export interface SitemapEntry {
  path: (locale: Locale) => string;
  /** Idiomas em que a página existe, se não forem todos. Nos outros ela fica fora do sitemap. */
  languages?: readonly Locale[] | undefined;
  updatedAt?: number;
}
const EVERY_LANGUAGE = LOCALES.map(({ code }) => code);

/** Endereço inteiro de cada página, em cada idioma em que ela existe. */
export const entryUrls = (origin: string, entries: SitemapEntry[]): string[] =>
  entries.flatMap(({ path, languages = EVERY_LANGUAGE }) => languages.map((code) => origin + path(code)));

/** Sitemap de um idioma, com as versões nos outros. */
export function sitemap(origin: string, locale: Locale, entries: SitemapEntry[]): string {
  const own = entries.filter(({ languages }) => !languages || languages.includes(locale));
  const rows = own.map(({ path, languages = EVERY_LANGUAGE, updatedAt }) => {
    // Página de um idioma só não tem outra versão para apontar.
    const links = (languages.length > 1 ? languages : [])
      .map((code) => `<xhtml:link rel="alternate" hreflang="${code}" href="${escapeXml(origin + path(code))}"/>`)
      .join("");
    const date = updatedAt ? `<lastmod>${new Date(updatedAt).toISOString().slice(0, 10)}</lastmod>` : "";
    return `<url><loc>${escapeXml(origin + path(locale))}</loc>${date}${links}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join("\n")}\n</urlset>\n`;
}

/** JSON seguro dentro de uma tag `<script>`. */
export const jsonLd = (data: object): string => JSON.stringify(data).replaceAll("<", "\\u003c");

/** O site e quem o publica. Vai na página sem idioma: é dela que o Google tira o nome mostrado no resultado. */
export function siteSchema({ origin, ...site }: { origin: string; name: string; description: string; logo: string }) {
  const url = `${origin}/`;
  const publisher = {
    "@type": "Organization",
    "@id": `${url}#organization`,
    name: site.name,
    url,
    logo: origin + site.logo,
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        name: site.name,
        url,
        description: site.description,
        inLanguage: EVERY_LANGUAGE,
        publisher: { "@id": publisher["@id"] },
      },
      publisher,
    ] as const,
  };
}

/**
 * Avisa Bing, Yandex e os outros buscadores do IndexNow de páginas novas ou mudadas: um aviso vale para todos. A chave é
 * pública. Eles conferem se ela está em um arquivo do site, para ninguém avisar pelos outros.
 */
export async function submitIndexNow({
  origin,
  key,
  urls,
  fetcher = fetch,
}: {
  origin: string;
  key: string;
  urls: string[];
  fetcher?: typeof fetch;
}): Promise<void> {
  // Um endereço de outro site faria a lista inteira ser recusada.
  const urlList = [...new Set(urls)].filter((url) => new URL(url).origin === origin);
  if (!urlList.length) return;
  const response = await fetcher("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(origin).host, key, keyLocation: `${origin}/${key}.txt`, urlList }),
    signal: AbortSignal.timeout(10_000),
  });
  await response.body?.cancel();
  if (!response.ok) throw new Error(`O IndexNow respondeu ${response.status}`);
}
