import netlify from "@astrojs/netlify";
import { defineConfig } from "astro/config";

const { SITE_URL, NETLIFY, URL: netlifyUrl } = process.env;

export default defineConfig({
  output: "server",
  site: SITE_URL || (NETLIFY && netlifyUrl) || "http://127.0.0.1:4321",
  trailingSlash: "ignore",
  // Estilo e script sempre em arquivo: a política de segurança (CSP) não aceita nada embutido.
  build: { inlineStylesheets: "never", format: "file" },
  markdown: { syntaxHighlight: false },
  vite: { build: { assetsInlineLimit: 0 } },
  session: false,
  prefetch: false,
  devToolbar: { enabled: false },
  server: { port: 4321, host: "127.0.0.1" },
  adapter: netlify({ imageCDN: false, devFeatures: false }),
});
