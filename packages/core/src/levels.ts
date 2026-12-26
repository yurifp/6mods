// Nível de conta (ADR 0018). É só um reconhecimento: não dá permissão nem muda limite. Isso é papel de `role` e `trust`.

/**
 * Pontos de cada ação. Quem soma e tira são os gatilhos das migrações 0009 e 0012, que têm estes números escritos à
 * mão: mudar aqui pede uma migração nova, com a recontagem de todos.
 */
export const XP = {
  /** Mod próprio no ar. */
  publish: 50,
  /** Nota dada, seja qual for. */
  rate: 5,
  /** Primeiro comentário ou relato à vista em cada mod. Os outros não valem nada, para ninguém ganhar com spam. */
  comment: 5,
  like: 2,
  /** Curtida recebida em um mod que a pessoa enviou. */
  liked: 2,
  /** Tópico do fórum à vista. */
  topic: 5,
  /** Primeira resposta à vista em cada tópico de outra pessoa. */
  post: 2,
} as const;

/** O que falta para cada nível é múltiplo disto. */
const STEP = 25;

/** Total de pontos em que o nível começa: 0, 50, 125, 225, 350... (L - 1)(L + 2) é sempre par, então a conta é inteira. */
export const xpForLevel = (level: number): number => (STEP * (level - 1) * (level + 2)) / 2;

/** A mesma conta ao contrário. No ponto exato em que o nível começa, a raiz é de um quadrado perfeito, e sai exata. */
export const levelOf = (xp: number): number =>
  Math.floor((Math.sqrt(9 + 8 * Math.floor(Math.max(0, xp) / STEP)) - 1) / 2);

export interface LevelProgress {
  level: number;
  /** Pontos desde o começo deste nível, de um total de `size`. */
  gained: number;
  size: number;
  /** Pontos até o próximo. */
  missing: number;
}

export function levelProgress(xp: number): LevelProgress {
  const level = levelOf(xp);
  const [start, next] = [xpForLevel(level), xpForLevel(level + 1)];
  return { level, gained: xp - start, size: next - start, missing: next - xp };
}
