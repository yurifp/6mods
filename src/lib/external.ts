import type { ModCard } from "@6mods/catalog";
import { externalCover, externalLanguages, externalPhoto, externalText } from "@6mods/catalog/external";
import type { Locale } from "@6mods/core";

type Texts = Pick<ModCard, "slug" | "summary" | "originalLocale" | "external">;
const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;" };

/** Mod externo com o nosso texto no idioma da página. Os outros mods voltam como são: o texto é de quem enviou. */
export function localized<T extends Texts>(mod: T, locale: Locale): T {
  const text = mod.external ? externalText(mod, locale) : null;
  if (!text) return mod;
  return {
    ...mod,
    summary: text.summary,
    originalLocale: text.language,
    ...("descriptionHtml" in mod && {
      descriptionHtml: `<p>${text.about.replace(/[&<>]/g, (char) => ENTITIES[char] ?? char)}</p>`,
    }),
  };
}

/** Idiomas em que a página do mod vai para os buscadores. Sem valor, todos: só o nosso texto de mod externo tem menos. */
export const indexedLanguages = (mod: Pick<ModCard, "slug" | "summary" | "external">) =>
  mod.external ? externalLanguages(mod) : undefined;

/** Imagem que o autor publicou no repositório dele, com licença aberta (ADR 0024). Os créditos estão em photos/CREDITS.md. */
export const authorCover = (mod: Pick<ModCard, "slug" | "external">) => {
  const width = mod.external ? externalCover(mod.slug) : null;
  return width ? { bucketKey: `covers/${mod.slug}/l.webp`, width, height: Math.round((width * 9) / 16) } : null;
};

/** Foto do site para um mod externo sem imagem. Nunca é apresentada como imagem do mod. */
export const themePhoto = (mod: Pick<ModCard, "slug" | "external">) => {
  const name = mod.external ? externalPhoto(mod.slug) : null;
  return name ? { bucketKey: `samples/${name}/l.webp`, width: 1600 } : null;
};
