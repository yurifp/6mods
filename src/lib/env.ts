import { siteOrigin } from "@6mods/core";

/** Endereço público, ou `null` enquanto o site não deve aparecer em buscadores. */
export const publicOrigin = siteOrigin(process.env.SITE_URL);
export const isTestSite = true;
/** Endereço que os buscadores podem ver. Com dados fictícios, nunca. */
export const indexedOrigin = isTestSite ? null : publicOrigin;
