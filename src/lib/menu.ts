import { catalog } from "@6mods/catalog";
import type { Locale } from "@6mods/core";

/** Jogos do topo e do rodapé. */
export const menu = (locale: Locale) =>
  catalog.games.map(({ key, labels }) => ({ key, slug: labels[locale].slug, name: labels[locale].name }));
