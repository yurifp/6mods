/** Número que sai do apelido: a mesma pessoa tem sempre o mesmo desenho e a mesma foto, sem guardar nada. */
export const seedOf = (handle: string) => [...handle].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 9973, 7);
