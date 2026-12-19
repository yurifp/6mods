/** Identidade e endereços do site em um só lugar. */
export const SITE = {
  name: "6MODS",
  /** Repositório público, só com a interface (ADR 0010). Se for nulo, o link não aparece. */
  repositoryUrl: "https://github.com/yurifp/6mods" as string | null,
  /** Jogo em destaque na página inicial. */
  featuredGame: "gta-6",
};

/** Linha do tempo da página inicial. Fontes em docs/design/README.md. */
export const TIMELINE = {
  announced: Date.UTC(2022, 1, 4),
  trailer: Date.UTC(2023, 11, 5),
  consoles: Date.UTC(2026, 10, 19),
};
