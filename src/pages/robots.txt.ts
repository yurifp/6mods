import { robotsTxt } from "@6mods/core";
import type { APIRoute } from "astro";
import { indexedOrigin } from "../lib/env.ts";

export const GET: APIRoute = () =>
  new Response(robotsTxt(indexedOrigin), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
