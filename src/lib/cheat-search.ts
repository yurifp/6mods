// Usado na página e no navegador: não importe nada pesado aqui.

/** Sem maiúscula, acento nem apóstrofo. O "ı" do turco também vira "i": o teclado de outros idiomas não o tem. */
export const fold = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\p{M}'’]/gu, "")
    .toLowerCase()
    .replaceAll("ı", "i");

/** Se cada palavra da busca aparece no texto, que já passou por `fold`. Busca vazia combina com tudo. */
export const matches = (query: string, folded: string) =>
  fold(query)
    .split(/\s+/)
    .every((word) => folded.includes(word));
