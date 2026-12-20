// Registra em data/daily.json o mod em destaque do dia. Roda todo dia no GitHub (daily.yml).
// O site usa a mesma regra, então os dois sempre concordam.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { dailyPick } from "../packages/catalog/src/daily.ts";

const { games, mods } = JSON.parse(readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8"));
const { date, pick } = dailyPick(mods, games.find(({ key }) => key === "gta-6").id);
if (!pick) throw new Error("Nenhum mod para destacar");

const { slug, title } = pick.mod;
writeFileSync(new URL("../data/daily.json", import.meta.url), `${JSON.stringify({ date, mod: slug }, null, 2)}\n`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `title=${title}\ndate=${date}\n`);
console.log(`${date}: ${title}`);
