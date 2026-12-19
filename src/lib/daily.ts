import { type Db, type ModCard, toCard } from "@6mods/catalog";
import daily from "../../data/daily.json" with { type: "json" };

/** Escolhido por scripts/daily.mjs, que roda uma vez por dia no GitHub. */
export async function dailyMod(db: Db, gameId: number): Promise<ModCard | null> {
  const found = db.mods.find(({ mod }) => mod.gameId === gameId && mod.slug === daily.mod);
  return found ? toCard(found) : null;
}
