import type { ExternalMod } from "./types.ts";

/** Onde o criador publica o mod. */
export const pageOf = ({ repo, page }: ExternalMod) => page ?? `https://github.com/${repo}`;

export function creatorOf(mod: ExternalMod) {
  if (mod.creator) return mod.creator;
  if (!mod.repo) throw new Error(`Falta o criador: ${mod.slug}`);
  return { name: mod.repo.slice(0, mod.repo.indexOf("/")), url: pageOf(mod).slice(0, pageOf(mod).lastIndexOf("/")) };
}
