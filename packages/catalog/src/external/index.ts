import type { Locale } from "@6mods/core";
import { EXTERNAL_MODS } from "./catalog.ts";
import { COVERS } from "./covers.ts";
import type { ExternalMod } from "./types.ts";

export { EXTERNAL_MODS, type ExternalMod };

const bySlug = new Map(EXTERNAL_MODS.map((mod) => [mod.slug, mod]));
const WRITTEN = ["en", "pt-BR", "es"] as const;

/** Largura da capa que veio do repositório do autor, quando a licença deixa. */
export const externalCover = (slug: string): number | null => COVERS[slug] ?? null;

/** Foto do site que ilustra o tema do mod. Não é imagem dele. */
export const externalPhoto = (slug: string): string | null => bySlug.get(slug)?.photo ?? null;

type Listed = { slug: string; summary: string };
/** O texto do banco ainda é o do catálogo. Se o criador ou a equipe mudou, vale o do banco. */
function written({ slug, summary }: Listed): ExternalMod | null {
  const own = bySlug.get(slug);
  return own && WRITTEN.some((code) => own[code][0] === summary) ? own : null;
}

/**
 * Idiomas em que o texto de um mod externo existe. Nos outros a página mostra o inglês, e os buscadores a veriam repetida.
 * Sem valor: o texto não é o do catálogo, e o mod vale como qualquer outro.
 */
export const externalLanguages = (mod: Listed): readonly Locale[] | undefined => (written(mod) ? WRITTEN : undefined);

/**
 * O texto de um mod externo no idioma da página, ou em inglês quando não há tradução.
 * Só vale enquanto o texto do banco for o do catálogo.
 */
export function externalText(mod: Listed & { originalLocale: string }, locale: Locale) {
  const own = written(mod);
  if (!own || mod.originalLocale === locale) return null;
  const language = WRITTEN.find((code) => code === locale) ?? "en";
  if (language === mod.originalLocale) return null;
  const [summary, about] = own[language];
  return { language, summary, about };
}
