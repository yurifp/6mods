/** Identidade e endereços do site em um só lugar. */
export const SITE = {
  name: "6MODS",
  /** Repositório público, só com a interface (ADR 0010). Se for nulo, o link não aparece. */
  repositoryUrl: "https://github.com/yurifp/6mods" as string | null,
  /** Canal do criador do site, citado na página inicial, no rodapé e no Sobre. */
  channel: { name: "Cutscene Hub", url: "https://www.youtube.com/@CutScene-Hub" },
  /** Jogo em destaque na página inicial. */
  featuredGame: "gta-6",
};

/** Linha do tempo da página inicial. Fontes em docs/design/README.md. */
export const TIMELINE = {
  announced: Date.UTC(2022, 1, 4),
  trailer: Date.UTC(2023, 11, 5),
  secondTrailer: Date.UTC(2025, 4, 6),
  gameplay: Date.UTC(2026, 7, 27),
  launchTrailer: Date.UTC(2026, 9, 15),
  consoles: Date.UTC(2026, 10, 19),
};

/** Foto do topo das páginas de cada jogo, em public/photos. */
export const GAME_PHOTOS: Record<string, string | undefined> = { "gta-6": "coast", "gta-5": "city" };
