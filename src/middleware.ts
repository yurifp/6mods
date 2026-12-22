import { defineMiddleware } from "astro:middleware";
import { catalog } from "@6mods/catalog";
import { DEFAULT_LOCALE, localeFromPath, negotiateLocale, pathFromLocale } from "@6mods/core";
import { indexedOrigin, publicOrigin } from "./lib/env.ts";
import { cookieNames, localeFromCookie } from "./lib/request.ts";

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

/** Endereço limpo para onde mandar a pessoa, ou `null` se o atual já serve. */
function cleanUrl(url: URL): URL | null {
  const parts = url.pathname.split("/");
  const first = parts[1] ?? "";
  const target = new URL(url);
  // /pt, /PT-BR e /es-MX viram o prefixo que usamos.
  if (!localeFromPath(first) && /^[a-z]{2}(-[a-z]{2})?$/i.test(first)) {
    const locale = negotiateLocale(first);
    if (locale) parts[1] = pathFromLocale(locale);
  }
  target.pathname = parts.join("/").replace(/(?<=.)\/+$/, "");
  return target.href === url.href ? null : target;
}

export const onRequest = defineMiddleware(async ({ url, cookies, locals, request, isPrerendered }, next) => {
  locals.db = catalog;
  locals.user = null;
  locals.origin = publicOrigin ?? url.origin;
  if (isPrerendered) {
    // Gerada no build: sem visitante e com os cabeçalhos em netlify.toml.
    locals.locale = localeFromPath(url.pathname.split("/")[1]) ?? DEFAULT_LOCALE;
    locals.mature = false;
    return next();
  }
  const isRead = request.method === "GET" || request.method === "HEAD";
  const target = isRead ? cleanUrl(url) : null;
  // Endereço absoluto: "//outro.site/" no caminho não vira redirecionamento para fora.
  if (target) return Response.redirect(target.href, 301);

  locals.locale =
    localeFromPath(url.pathname.split("/")[1]) ??
    localeFromCookie(cookies.get(cookieNames.locale)?.value) ??
    negotiateLocale(request.headers.get("accept-language")) ??
    DEFAULT_LOCALE;
  locals.mature = cookies.get(cookieNames.mature)?.value === "1";

  const rendered = await next();
  const response = new Response(rendered.body, rendered);
  const { headers } = response;
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Permissions-Policy", "camera=(), geolocation=(), microphone=(), payment=(), usb=()");
  // O servidor de desenvolvimento injeta estilo e script na página, então a CSP vale só no build.
  if (import.meta.env.PROD) headers.set("Content-Security-Policy", CSP);
  if (url.protocol === "https:") headers.set("Strict-Transport-Security", "max-age=31536000");
  if (!indexedOrigin) headers.set("X-Robots-Tag", "noindex");
  // A página depende do filtro adulto e, na raiz, do idioma: nunca em cache compartilhado.
  if (!headers.has("Cache-Control")) headers.set("Cache-Control", "private, no-cache");
  return response;
});
