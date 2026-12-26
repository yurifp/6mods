import type { ModPage } from "./types.ts";

const DAY = 24 * 60 * 60 * 1000;

/**
 * Mod em destaque no dia, pela data de Brasília. Nunca um 18+.
 * Rodízio: cada destaque do jogo aparece uma vez antes de algum repetir.
 * O site calcula a cada visita, então o destaque troca sem publicar de novo.
 */
export function dailyPick(mods: readonly ModPage[], gameId: number, now = new Date()) {
  // AAAA-MM-DD
  const date = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" }).format(now);
  const choices = mods.filter(
    ({ mod }) => mod.gameId === gameId && mod.contentRating === "general" && mod.featuredAt !== null,
  );
  return { date, pick: choices[(Date.parse(date) / DAY) % choices.length] ?? null };
}
