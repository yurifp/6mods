export const COMPAT_LABELS = ["official", "unofficial_pc", "console", "standalone", "concept"] as const;
export type CompatLabel = (typeof COMPAT_LABELS)[number];

export const CONTENT_RATINGS = ["general", "mature"] as const;
export type ContentRating = (typeof CONTENT_RATINGS)[number];

export const HOSTING_MODES = ["hosted", "link_only"] as const;
export type HostingMode = (typeof HOSTING_MODES)[number];

export const MOD_STATUSES = ["draft", "pending", "published", "rejected", "taken_down"] as const;
export type ModStatus = (typeof MOD_STATUSES)[number];

export const PERMISSIONS = ["credit", "ask", "none"] as const;
export type Permission = (typeof PERMISSIONS)[number];

/** `stars`: estrelas do repositório, para os mods que ainda não têm nota nem visita aqui. */
export const SORTS = ["new", "week", "top", "rating", "stars", "featured"] as const;
export type Sort = (typeof SORTS)[number];
export const DEFAULT_SORT: Sort = "new";

const pick = <T extends string>(values: readonly T[], value: string | null | undefined) =>
  values.find((item) => item === value) ?? null;

/** Filtros de uma lista, lidos da URL. Valor desconhecido é ignorado. */
export interface ListFilters {
  sort: Sort;
  compat: CompatLabel[];
  openSource: boolean;
  /** Só os mods com página ou código no GitHub. */
  github: boolean;
  cursor: string | null;
}

export function parseFilters(params: URLSearchParams): ListFilters {
  const source = params.getAll("source");
  const compat = params.getAll("compat").flatMap((value) => pick(COMPAT_LABELS, value) ?? []);
  return {
    sort: pick(SORTS, params.get("sort")) ?? DEFAULT_SORT,
    compat: [...new Set(compat)],
    openSource: source.includes("open"),
    github: source.includes("github"),
    cursor: params.get("after"),
  };
}

/** Parâmetros na ordem fixa, sem os que têm valor padrão. Evita URLs duplicadas. */
export function filterParams(filters: Partial<ListFilters>): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.sort && filters.sort !== DEFAULT_SORT) params.set("sort", filters.sort);
  for (const label of COMPAT_LABELS) if (filters.compat?.includes(label)) params.append("compat", label);
  if (filters.openSource) params.append("source", "open");
  if (filters.github) params.append("source", "github");
  if (filters.cursor) params.set("after", filters.cursor);
  return params;
}

/** Peso da média geral na nota que ordena: vale por `votes` votos de nota `average`. O gatilho do banco repete a conta. */
export const RATING_PRIOR = { votes: 8, average: 3.5 } as const;

/** Nota usada para ordenar: puxa mods com poucos votos para a média. Inteiro, em milésimos. */
export function ratingScore(average: number, votes: number): number {
  if (votes === 0) return 0;
  const { votes: priorVotes, average: priorAverage } = RATING_PRIOR;
  return Math.round(((priorVotes * priorAverage + average * votes) / (priorVotes + votes)) * 1000);
}

/** Duas falhas seguidas na conferência semanal e a página mostra "link indisponível" (ADR 0005). */
export const LINK_DOWN_AFTER = 2;
