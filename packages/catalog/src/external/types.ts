import type { CompatLabel } from "@6mods/core";

/** O que o repositório diz de si mesmo. `pnpm externals` atualiza. */
export interface Facts {
  stars: number;
  licence: string | null;
  created: string;
  updated: string;
  version: string | null;
}

/** Resumo, para as listas, e um parágrafo, para a página do mod. */
type Words = [summary: string, about: string];

/**
 * Um mod que o criador não cadastrou aqui (ADR 0024). Os textos são nossos: nada copiado da página dele.
 * Estrelas, licença, versão e datas ficam em `facts.json`, que `pnpm externals` busca no GitHub.
 * O `slug` não se repete nem entre jogos: é por ele que o site acha o texto e a capa.
 */
export interface ExternalMod {
  slug: string;
  title: string;
  /** Sem valor: GTA 6. */
  game?: "gta-5";
  /** `dono/repositório` no GitHub, ou no servidor de `page`, quando ela é o próprio repositório. */
  repo?: string;
  /** Onde o criador publica o mod. Sem valor: o repositório no GitHub. */
  page?: string;
  /** Sem valor: o dono do repositório. */
  creator?: { name: string; url: string };
  /** O que se leu na página do mod e o repositório não diz. Vale mais que ele. */
  facts?: Partial<Facts>;
  category: string;
  /** Sem valor: em GTA 6, roda só em versão não oficial para PC; em GTA 5, na oficial. */
  compat?: CompatLabel;
  /** `slug` de outros mods do mesmo jogo que precisam estar instalados. `either`: VISE ou ViceHook. */
  needs?: string[];
  tags?: string[];
  mature?: true;
  featured?: true;
  /** Foto do site que ilustra o tema, em public/samples, para quando não há capa em `covers.ts`. Não é do mod, e a página avisa. */
  photo: string;
  en: Words;
  "pt-BR": Words;
  es: Words;
}
