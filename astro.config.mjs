import vercel from "@astrojs/vercel";
import { defineConfig } from "astro/config";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  output: "server",
  site: process.env.SITE_URL || (host ? `https://${host}` : "http://127.0.0.1:4321"),
  trailingSlash: "ignore",
  // Estilo e script sempre em arquivo: a política de segurança (CSP) não aceita nada embutido.
  build: { inlineStylesheets: "never", format: "file" },
  markdown: { syntaxHighlight: false },
  vite: { build: { assetsInlineLimit: 0 } },
  session: false,
  prefetch: false,
  devToolbar: { enabled: false },
  server: { port: 4321, host: "127.0.0.1" },
  adapter: vercel(),
});
