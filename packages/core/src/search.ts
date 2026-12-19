export const MAX_QUERY_LENGTH = 80;
const MAX_TERMS = 8;

/**
 * Converte o texto digitado em uma expressão FTS5 segura.
 * Cada palavra vira um prefixo entre aspas, então operadores e sintaxe do FTS5 não passam.
 */
export function toFtsQuery(text: string): string | null {
  const terms = text
    .slice(0, MAX_QUERY_LENGTH)
    .normalize("NFC")
    .match(/[\p{L}\p{N}]+/gu);
  if (!terms) return null;
  return terms
    .slice(0, MAX_TERMS)
    .map((term) => `"${term}"*`)
    .join(" ");
}
