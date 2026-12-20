import { type Db, dailyPick, type ModCard, toCard } from "@6mods/catalog";

/** Troca à meia-noite de Brasília. O GitHub só registra a escolha, em data/daily.json. */
export async function dailyMod(db: Db, gameId: number): Promise<ModCard | null> {
  const { pick } = dailyPick(db.mods, gameId);
  return pick && toCard(pick);
}
