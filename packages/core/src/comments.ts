// O que a tela precisa saber de comentários e notas. As regras de quem pode o quê ficam em community.ts.

export const COMMENT_KINDS = ["comment", "bug"] as const;
export type CommentKind = (typeof COMMENT_KINDS)[number];

/** `held` espera a equipe. `deleted` foi apagado por quem escreveu, e só o lugar fica, para a conversa não quebrar. */
export const COMMENT_STATUSES = ["visible", "held", "removed", "deleted"] as const;
export type CommentStatus = (typeof COMMENT_STATUSES)[number];

/** Contestação de um comentário removido. Aceita, o comentário volta e a contestação some com ela. */
export const APPEAL_STATES = ["open", "denied"] as const;
export type AppealState = (typeof APPEAL_STATES)[number];

export const BUG_STATES = ["open", "fixed", "closed"] as const;
export type BugState = (typeof BUG_STATES)[number];

/** Comentário, resposta e resposta da resposta. */
export const MAX_LEVEL = 3;
/** Respostas em uma conversa. Depois disso, é melhor abrir outra. */
export const MAX_REPLIES = 100;

export const STARS = [1, 2, 3, 4, 5] as const;
export const isStars = (value: number): value is (typeof STARS)[number] => STARS.some((stars) => stars === value);

/** Cada estrela ocupa um quadro de 24, com 2,5 vazios de cada lado do desenho. */
export const STAR_SIZE = 24;
/** Largura cheia da fila de cinco estrelas, com a mesma casa decimal do número escrito ao lado. */
export function starsWidth(average: number): number {
  const tenths = Math.round(Math.min(Math.max(average, 0), STARS.length) * 10);
  const full = Math.floor(tenths / 10) * STAR_SIZE;
  const rest = tenths % 10;
  return rest ? full + (25 + rest * 19) / 10 : full;
}
