// Falha quando um idioma não tem a mesma chave ou variável que o inglês, quando falta uma forma de plural
// que o idioma usa e quando um texto continua em inglês.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.join(import.meta.dirname, "..", "messages");
const BASE = "en";

const texts = (message) =>
  typeof message === "string" ? [message] : message.flatMap((item) => Object.values(item.match));
const variables = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
const entries = (messages) => Object.entries(messages).filter(([key]) => key !== "$schema");

/** Palavras iguais nos dois idiomas. Texto igual ao inglês fora desta lista é tradução esquecida. */
const SAME = {
  "*": [
    "PC",
    "Mod",
    "Mods",
    "Muscle cars",
    "Mod {id}",
    "Menu",
    "Tag",
    "Tags",
    "Bugs",
    "{name}: {role}",
    "+{n} XP",
    "Forum",
  ],
  es: ["No", "Ideas"],
  "pt-BR": ["Consoles", "Downloads", "SUVs", "Off-road", "Cheats"],
  fr: [
    ...["Consoles", "Open source", "Images", "Version", "Versions", "Description", "Installation", "Notifications"],
    ...["Quotas", "Message", "Visible", "Signature", "Sources", "Police"],
    ...["Collections", "Collection", "Collection {id}", "Garage"],
  ],
  de: [
    ...["{tag} in {game}", "Bugs in {title}", "{name} (optional)", "(optional)", "Version", "Downloads"],
    ...["Installation", "Moderation", "Passkey", "Passkeys", "Level", "Level {n}", "News", "Garage", "Cheats"],
    "Code: {keys}",
  ],
  it: ["{tag} in {game}", "In {language}", "Open source", "team", "Account", "Password", "Passkey", "No", "Garage"],
};

/** Formas de plural que os números de 0 a 200 usam no idioma, fora o caso geral. Milhão redondo cai no caso geral. */
export function pluralForms(locale) {
  const rules = new Intl.PluralRules(locale);
  const forms = new Set(Array.from({ length: 201 }, (_, n) => rules.select(n)));
  forms.delete("other");
  return forms;
}

/** Lista de problemas de um idioma em relação ao idioma base. */
export function compare(base, other, locale) {
  const problems = [];
  const forms = pluralForms(locale);
  const same = new Set([...SAME["*"], ...(SAME[locale] ?? [])]);
  const baseMap = new Map(entries(base));
  const otherMap = new Map(entries(other));
  for (const key of otherMap.keys()) if (!baseMap.has(key)) problems.push(`${key}: não existe no idioma base`);

  for (const [key, source] of baseMap) {
    const target = otherMap.get(key);
    if (target === undefined) {
      problems.push(`${key}: falta tradução`);
      continue;
    }
    if (Array.isArray(source) !== Array.isArray(target)) {
      problems.push(`${key}: um idioma usa plural e o outro não`);
      continue;
    }
    if (texts(target).some((text) => !text.trim())) problems.push(`${key}: texto vazio`);
    const wanted = new Set(texts(source).flatMap(variables));
    for (const text of texts(target)) {
      const found = new Set(variables(text));
      const diff = [...wanted.symmetricDifference(found)];
      if (diff.length) problems.push(`${key}: variável diferente (${diff.join(", ")})`);
    }
    if (Array.isArray(target)) {
      const cases = target.flatMap((item) => Object.keys(item.match));
      // Sem o caso geral, um número fora da regra mostraria a chave no lugar do texto.
      if (!cases.some((name) => name.endsWith("=*"))) problems.push(`${key}: falta o caso geral "=*"`);
      const found = new Set(cases.map((name) => name.split("=")[1]).filter((name) => name !== "*"));
      for (const form of forms) if (!found.has(form)) problems.push(`${key}: falta a forma de plural "${form}"`);
      for (const form of found) if (!forms.has(form)) problems.push(`${key}: o idioma não usa a forma "${form}"`);
    } else if (target === source && !same.has(target)) {
      problems.push(`${key}: igual ao inglês ("${target}")`);
    }
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const read = (locale) => JSON.parse(readFileSync(path.join(DIR, `${locale}.json`), "utf8"));
  const { locales } = JSON.parse(readFileSync(path.join(DIR, "..", "project.inlang", "settings.json"), "utf8"));
  const base = read(BASE);
  const problems = locales.flatMap((locale) =>
    // O inglês só é conferido nos plurais: comparado com ele mesmo, todo texto é igual.
    compare(base, read(locale), locale)
      .filter((text) => locale !== BASE || !text.includes("igual ao inglês"))
      .map((text) => `${locale}: ${text}`),
  );
  if (problems.length) {
    console.error(`Textos com problema:\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  console.log(`${entries(base).length} textos completos em ${locales.join(", ")}.`);
}
