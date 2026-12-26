import { type Locale, pathFromLocale } from "@6mods/core";
import { m } from "@6mods/i18n";
import data from "../../content/cheats/cheats.json" with { type: "json" };

// Só página estática importa este arquivo: os textos dos doze idiomas não podem ir para o Worker.

/** Assuntos, na ordem da página. O nome de cada um é também o ponto da página (#). */
export const CHEAT_GROUPS = {
  player: m.cheats_player,
  wanted: m.cheats_police,
  weapons: m.cheats_weapons,
  vehicles: m.cheats_vehicles,
  world: m.cheats_world,
  "screen-filters": m.cheats_screen_filters,
};
export type CheatGroup = keyof typeof CHEAT_GROUPS;

/** O que é igual em todos os idiomas. Os nomes ficam em inglês, como no jogo. */
export interface Cheat {
  /** Também é o ponto da página (#). Não muda. */
  id: string;
  group: CheatGroup;
  name: string;
  /** Uma letra por seta: U, D, L e R. PS5 e Xbox usam a mesma sequência. */
  code: string;
  /** Os guias não concordam na sequência: o fim que alguns deles dão. */
  disputed?: string;
  /** Os guias não concordam no desbloqueio: para alguns, basta terminar a história. */
  storyMayBeEnough?: boolean;
}
export const CHEATS = data.cheats as Cheat[];
/** Dia em que as sequências foram comparadas nos guias de `guides`. */
export const CHEATS_CHECKED = new Date(data.checked);

const texts = import.meta.glob<Record<string, { effect: string; unlock: string } | undefined>>(
  "../../content/cheats/*.json",
  { eager: true, import: "default" },
);
/** O que o cheat faz e como ele é liberado. */
export function cheatText({ id }: Cheat, locale: Locale) {
  const text = texts[`../../content/cheats/${pathFromLocale(locale)}.json`]?.[id];
  if (!text) throw new Error(`Falta o texto de ${id} em content/cheats/${pathFromLocale(locale)}.json`);
  return text;
}

const KEYS = {
  U: { name: "up", text: m.cheats_up },
  D: { name: "down", text: m.cheats_down },
  L: { name: "left", text: m.cheats_left },
  R: { name: "right", text: m.cheats_right },
};
/** As setas de uma sequência: o nome serve de classe, e o texto é o que o leitor de tela fala. */
export const cheatKeys = (code: string, locale: Locale) =>
  [...code].map((key) => {
    const { name, text } = KEYS[key as keyof typeof KEYS];
    return { name, text: text({}, { locale }) };
  });
export const spoken = (code: string, locale: Locale) =>
  cheatKeys(code, locale)
    .map(({ text }) => text)
    .join(locale === "ja" || locale === "zh-Hans" ? "、" : ", ");
