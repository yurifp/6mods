// Escolhe o mod em destaque do dia e grava em data/daily.json. Roda todo dia no GitHub (daily.yml).
// Rodízio: cada mod do jogo principal aparece uma vez antes de algum repetir. Nunca um 18+.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";

const GAME = "gta-6";
const DAY = 24 * 60 * 60 * 1000;
const file = new URL("../data/daily.json", import.meta.url);

const { games, mods } = JSON.parse(readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8"));
const gameId = games.find(({ key }) => key === GAME).id;
const choices = mods
  .filter(({ mod, images }) => mod.gameId === gameId && mod.contentRating === "general" && images.length > 0)
  .map(({ mod }) => mod);
if (!choices.length) throw new Error("Nenhum mod para destacar");

// Data de Brasília, no formato AAAA-MM-DD.
const date = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" }).format(new Date());
const mod = choices[(Date.parse(date) / DAY) % choices.length];

writeFileSync(file, `${JSON.stringify({ date, mod: mod.slug }, null, 2)}\n`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `title=${mod.title}\ndate=${date}\n`);
console.log(`${date}: ${mod.title}`);
