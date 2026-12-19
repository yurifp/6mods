import { sitemapIndex } from "@6mods/core";
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ locals }) =>
  new Response(sitemapIndex(locals.origin), {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
