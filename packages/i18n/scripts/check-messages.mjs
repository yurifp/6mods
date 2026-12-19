// Falha quando um idioma não tem a mesma chave, variável ou plural que o inglês.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.join(import.meta.dirname, "..", "messages");
const BASE = "en";

const texts = (message) =>
  typeof message === "string" ? [message] : message.flatMap((item) => Object.values(item.match));
const variables = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
const entries = (messages) => Object.entries(messages).filter(([key]) => key !== "$schema");

/** Lista de problemas de um idioma em relação ao idioma base. */
export function compare(base, other) {
  const problems = [];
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
    }
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const read = (locale) => JSON.parse(readFileSync(path.join(DIR, `${locale}.json`), "utf8"));
  const { locales } = JSON.parse(readFileSync(path.join(DIR, "..", "project.inlang", "settings.json"), "utf8"));
  const base = read(BASE);
  const problems = locales.flatMap((locale) => compare(base, read(locale)).map((text) => `${locale}: ${text}`));
  if (problems.length) {
    console.error(`Textos com problema:\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  console.log(`${entries(base).length} textos completos em ${locales.join(", ")}.`);
}
