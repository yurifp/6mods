import { EXTRAS } from "./extras.ts";
import { GTA5 } from "./gta5.ts";
import { PEOPLE } from "./people.ts";
import { SCRIPTS } from "./scripts.ts";
import { TOOLS } from "./tools.ts";
import type { ExternalMod } from "./types.ts";
import { VEHICLES } from "./vehicles.ts";
import { WORLD } from "./world.ts";

/** Mods de verdade que o criador não cadastrou aqui. Entram só com link e crédito (ADR 0024). */
export const EXTERNAL_MODS: ExternalMod[] = [
  ...TOOLS,
  ...SCRIPTS,
  ...VEHICLES,
  ...WORLD,
  ...PEOPLE,
  ...EXTRAS,
  ...GTA5,
];
