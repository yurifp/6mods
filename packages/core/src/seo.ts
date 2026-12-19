import { LOCALES, type Locale } from "./locales.ts";

const escapeXml = (text: string) => text.replace(/[<>&'"]/g, (char) => `&#${char.charCodeAt(0)};`);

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
  updatedAt?: number;
}

/** Sitemap de um idioma, com as versões nos outros. */
export function sitemap(origin: string, locale: Locale, entries: SitemapEntry[]): string {
  const rows = entries.map(({ path, updatedAt }) => {
    const links = LOCALES.map(
      ({ code }) => `<xhtml:link rel="alternate" hreflang="${code}" href="${escapeXml(origin + path(code))}"/>`,
    ).join("");
    const date = updatedAt ? `<lastmod>${new Date(updatedAt).toISOString().slice(0, 10)}</lastmod>` : "";
    return `<url><loc>${escapeXml(origin + path(locale))}</loc>${date}${links}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join("\n")}\n</urlset>\n`;
}

/** JSON seguro dentro de uma tag `<script>`. */
export const jsonLd = (data: object): string => JSON.stringify(data).replaceAll("<", "\\u003c");
