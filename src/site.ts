/** Identidade e endereços do site em um só lugar. */
export const SITE = {
  name: "GTA6MODS",
  /** Repositório público, só com a interface (ADR 0010). Se for nulo, o link não aparece. */
  repositoryUrl: "https://github.com/yurifp/6mods" as string | null,
  /** Canal do criador do site, citado na página inicial, no rodapé e no Sobre. */
  channel: { name: "Cutscene Hub", url: "https://www.youtube.com/@CutScene-Hub" },
  /** Onde o canal vende o modpack que a Garagem mostra (ADR 0025). */
  modpackUrl: "https://www.patreon.com/cw/CutSceneHub",
  /**
   * Quem responde pelo site, citado nos termos, na privacidade e na política de conteúdo. É público: aparece nas páginas
   * e vai para o repositório aberto. Enquanto faltar um deles, o rascunho mostra o que falta e o site não sai do rascunho.
   */
  contact: { name: "Yuri" as string | null, email: "contato@gta6mods.cloud" as string | null },
  /** Jogo em destaque na página inicial. */
  featuredGame: "gta-6",
  /** Prova aos buscadores do IndexNow que o aviso é nosso. É pública: o arquivo com o mesmo nome fica em public. */
  indexNowKey: "17620afa9067396d79e799609ca9ed88",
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

/** Foto da placa de cada categoria na página inicial, em public. As de `samples` também têm crédito em photos/CREDITS.md. */
export const CATEGORY_PHOTOS: Record<string, string | undefined> = {
  vehicles: "photos/pink-car",
  scripts: "samples/night-city",
  maps: "samples/pier",
  graphics: "samples/clouds",
  characters: "samples/hotel",
  weapons: "samples/flare",
  paint: "photos/car-meet",
  sounds: "samples/radio",
  tools: "photos/workshop",
  misc: "photos/balloons",
};

/** Foto do topo das páginas de cada jogo, em public/photos. */
export const GAME_PHOTOS: Record<string, string | undefined> = { "gta-6": "coast", "gta-5": "city" };
