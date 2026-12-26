// Desenhos próprios do GTA6MODS, em uma grade de 48. Cores pelas classes em styles/global.css:
// c = cor do desenho, a = cor de apoio, s = fundo do quadrado; l* = só contorno. A cor de cada tipo também fica lá.

/** O logo: 6MODS em letras de bloco inclinadas, desenhadas para o site. O 6 leva o entardecer. */
export const LOGO_BOX = "-14 -52 459 152";
// Outro lugar da mesma página repete o desenho com <use href="#logo">, e a placa de nível 40 usa o degradê #dusk.
export const logo = `<svg viewBox="${LOGO_BOX}" aria-hidden="true"><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#cba6ff"/><stop offset=".45" stop-color="#ff6f91"/><stop offset=".72" stop-color="#ff6a4d"/><stop offset="1" stop-color="#ffc233"/></linearGradient><g id="logo" transform="skewX(-9)"><path d="M30-52H56a24 24 0 0124 24V72a28 28 0 01-28 28H28a28 28 0 01-28-28V-22a30 30 0 0130-30zM34-20V14H80V3H45V-20zM34 44V76H45V44z" fill="url(#dusk)"/><path d="M89 0H178a20 20 0 0120 20V97a3 3 0 01-3 3H89a3 3 0 01-3-3V3a3 3 0 013-3zM119 27V100H129V27zM155 27V100H165V27zM224 0H261a20 20 0 0120 20V80a20 20 0 01-20 20H224a20 20 0 01-20-20V20a20 20 0 0120-20zM237 26V74H248V26zM290 0H339a26 26 0 0126 26V74a26 26 0 01-26 26H290a3 3 0 01-3-3V3a3 3 0 013-3zM320 26V74H331V26zM391 0H442a3 3 0 013 3V80a20 20 0 01-20 20H374a3 3 0 01-3-3V20a20 20 0 0120-20zM403 25V36H445V25zM371 64V75H413V64z" fill="#fff"/></g></svg>`;

const categoryIcons: Record<string, string> = {
  vehicles:
    '<path class="c" d="M2 33v-6c0-2.6 1.7-4.4 4.2-4.9L13 20.8l5.6-7.3A4 4 0 0121.8 12h9.4a4 4 0 013.2 1.6l5.4 7.2 3 .7a4.2 4.2 0 013.2 4.1V33a2 2 0 01-2 2H4a2 2 0 01-2-2z"/><path class="a" d="M17.6 20.5l4-5.2a1 1 0 01.8-.3H25.2v5.5zM28.2 15h2.9a1 1 0 01.8.4l3.8 5.1h-7.5z"/><circle class="c ring" cx="13" cy="35" r="6"/><circle class="c ring" cx="35" cy="35" r="6"/><circle class="a" cx="13" cy="35" r="2"/><circle class="a" cx="35" cy="35" r="2"/>',
  scripts:
    '<rect class="c" x="4" y="8" width="40" height="32" rx="5"/><path class="ls" d="M12.5 17.5L19 24l-6.5 6.5"/><path class="la" d="M24 31h11"/>',
  maps: '<path class="la" d="M12 34c-4.3 1.1-7 2.7-7 4.5C5 42 13.5 44.5 24 44.5S43 42 43 38.5c0-1.8-2.7-3.4-7-4.5"/><path class="c" d="M24 3a13.5 13.5 0 0113.5 13.5C37.5 26 24 38.5 24 38.5S10.5 26 10.5 16.5A13.5 13.5 0 0124 3z"/><circle class="s" cx="24" cy="16.5" r="5"/>',
  graphics:
    '<circle class="lc" cx="24" cy="24" r="9.5"/><path class="c" d="M24 14.5a9.5 9.5 0 010 19z"/><path class="la" d="M24 3.5v5M24 39.5v5M3.5 24h5M39.5 24h5M9.5 9.5l3.5 3.5M35 35l3.5 3.5M38.5 9.5L35 13M13 35l-3.5 3.5"/>',
  characters:
    '<circle class="c" cx="24" cy="13.5" r="9.5"/><path class="s" d="M16.6 11h14.8v2.6a2.6 2.6 0 01-2.6 2.6h-.9c-1.4 0-2.4-.9-2.7-2.2h-2.4c-.3 1.3-1.3 2.2-2.7 2.2h-.9a2.6 2.6 0 01-2.6-2.6z"/><path class="c" d="M5.5 44c0-10.5 8-18 18.5-18s18.5 7.5 18.5 18z"/><path class="a" d="M17.5 27.2L24 37l6.5-9.8A20 20 0 0024 26a20 20 0 00-6.5 1.2z"/>',
  weapons:
    '<circle class="lc" cx="24" cy="24" r="13.5"/><path class="lc" d="M24 3.5V15M24 33v11.5M3.5 24H15M33 24h11.5"/><circle class="a" cx="24" cy="24" r="3.4"/>',
  paint:
    '<rect class="c" x="15" y="6" width="7" height="6" rx="1.5"/><path class="c" d="M9.5 20c0-4 3.5-6.5 9-6.5s9 2.5 9 6.5z"/><path class="c" d="M9 22h19v19a3 3 0 01-3 3H12a3 3 0 01-3-3z"/><path class="a" d="M9 28h19v9H9z"/><g class="a"><circle cx="28.5" cy="9" r="1.9"/><circle cx="34.5" cy="5.5" r="1.9"/><circle cx="34.5" cy="12.5" r="1.9"/><circle cx="40.5" cy="3" r="1.9"/><circle cx="40.5" cy="9" r="1.9"/><circle cx="40.5" cy="15" r="1.9"/></g>',
  sounds:
    '<path class="c" d="M3.5 19.5a2.5 2.5 0 012.5-2.5h6.5L22 9.2A1.5 1.5 0 0124.5 10.4v27.2a1.5 1.5 0 01-2.5 1.2L12.5 31H6a2.5 2.5 0 01-2.5-2.5z"/><path class="la" d="M30.5 17a10 10 0 010 14M36.5 10.5a19 19 0 010 27"/>',
  tools:
    '<path class="lc" d="M16.5 15v-3.5a3 3 0 013-3h9a3 3 0 013 3V15"/><rect class="c" x="3" y="15" width="42" height="25" rx="4.5"/><path class="ls" d="M3 26h42"/><rect class="a ring" x="10.5" y="21.5" width="7" height="9" rx="2"/><rect class="a ring" x="30.5" y="21.5" width="7" height="9" rx="2"/>',
  misc: '<path class="a" d="M24 3.5L42.5 12.7 24 22 5.5 12.7z"/><path class="c" d="M4 16.5l18.2 9.2V45L5.3 36.5A2.4 2.4 0 014 34.4zM44 16.5l-18.2 9.2V45l16.9-8.5a2.4 2.4 0 001.3-2.1z"/>',
};

/** Pessoa com um sinal de mais, na página de cadastro. */
export const join =
  '<svg class="mark" viewBox="0 0 48 48" aria-hidden="true"><circle cx="20" cy="14" r="9.5"/><path d="M3 42c0-10 7-16 17-16 4.6 0 8.6 1.3 11.5 3.7A10.5 10.5 0 0027.6 43H4a1 1 0 01-1-1z"/><path d="M37 29.5V43M30.2 36.3h13.6" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/></svg>';

/** Envelope fechado, na página que manda conferir o e-mail. A aba e o corpo são duas peças, separadas por um vão. */
export const letter =
  '<svg class="mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M7 9.5h34a4 4 0 014 4v1.8L25.6 27.2a3 3 0 01-3.2 0L3 15.3v-1.8a4 4 0 014-4z"/><path d="M3 20.2l17.8 10.9a6 6 0 006.4 0L45 20.2v14.3a4 4 0 01-4 4H7a4 4 0 01-4-4z"/></svg>';

/** Olho do botão que mostra a senha. O risco some quando ela está à vista (styles/forms.css). */
export const eye =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12C5 7.8 8.3 5.7 12 5.7S19 7.8 21.5 12C19 16.2 15.7 18.3 12 18.3S5 16.2 2.5 12z"/><circle cx="12" cy="12" r="2.8"/><path class="slash" d="M4.5 19.5l15-15"/></svg>';

// O mesmo desenho no botão do mod e no menu da conta.
const heart =
  '<path d="M12 20.8l-1.6-1.4C5 14.6 2.4 12.2 2.4 8.7A5.2 5.2 0 017.7 3.4c1.7 0 3.3.8 4.3 2.1a5.6 5.6 0 014.3-2.1 5.2 5.2 0 015.3 5.3c0 3.5-2.6 5.9-8 10.7z"/>';
const bookmark = '<path d="M6.9 3h10.2a1.4 1.4 0 011.4 1.4v16.4L12 16.3l-6.5 4.5V4.4A1.4 1.4 0 016.9 3z"/>';
const talk =
  '<path d="M4.6 3.6h14.8a2 2 0 012 2v9.6a2 2 0 01-2 2h-7.2L7 21.4v-4.2H4.6a2 2 0 01-2-2V5.6a2 2 0 012-2z"/>';
const bell =
  '<path d="M12 2.8a6.3 6.3 0 00-6.3 6.3c0 3.9-1 5.8-2.4 7.6h17.4c-1.4-1.8-2.4-3.7-2.4-7.6A6.3 6.3 0 0012 2.8zM9.4 19.2h5.2a2.6 2.6 0 01-5.2 0z"/>';

/** Menu da conta, em uma grade de 24. */
export const menuIcon = {
  send: '<path d="M12 2.8l6.6 6.9-2.2 2.1-2.9-3v8.4h-3V8.8l-2.9 3-2.2-2.1zM3.5 15.5h3v3.2h11v-3.2h3v6.2h-17z"/>',
  profile: '<circle cx="12" cy="7.4" r="4.9"/><path d="M2.8 21.6c0-5 3.7-8.2 9.2-8.2s9.2 3.2 9.2 8.2z"/>',
  mods: '<path d="M12 1.9l9.2 4.6L12 11.1 2.8 6.5zM1.9 8.8l8.9 4.4v9L3 18.4c-.7-.3-1.1-.9-1.1-1.6zM22.1 8.8l-8.9 4.4v9l7.8-3.8c.7-.3 1.1-.9 1.1-1.6z"/>',
  collections:
    '<path d="M4.2 8.4h10.4a1.4 1.4 0 011.4 1.4v10a1.4 1.4 0 01-1.4 1.4H4.2a1.4 1.4 0 01-1.4-1.4v-10a1.4 1.4 0 011.4-1.4z"/><path d="M8.2 2.8h11.6a1.4 1.4 0 011.4 1.4v11.6a1.4 1.4 0 01-1.4 1.4h-1.6V7.6a1.4 1.4 0 00-1.4-1.4H6.8v-2a1.4 1.4 0 011.4-1.4z"/>',
  topics: talk,
  likes: heart,
  saved: bookmark,
  following: bell,
  settings:
    '<path fill-rule="evenodd" d="M10.1 2h3.8l.6 2.7 1.7.7 2.4-1.5 2.6 2.6-1.4 2.4.7 1.8 2.7.6v3.4l-2.7.6-.7 1.8 1.4 2.4-2.6 2.6-2.4-1.5-1.7.7-.6 2.7h-3.8l-.6-2.7-1.7-.7-2.4 1.5-2.6-2.6 1.4-2.4-.7-1.8-2.7-.6v-3.4l2.7-.6.7-1.8-1.4-2.4 2.6-2.6 2.4 1.5 1.7-.7zM12 8.4a3.6 3.6 0 100 7.2 3.6 3.6 0 000-7.2z"/>',
  team: '<path d="M12 1.8l8.6 3.1v6.3c0 5.2-3.4 9-8.6 11-5.2-2-8.6-5.8-8.6-11V4.9zm-1.1 13.9l6-6-1.8-1.8-4.2 4.2-2-2-1.8 1.8z"/>',
} as const;
export type MenuIcon = keyof typeof menuIcon;

/** Ícones pequenos dos números de um mod, em uma grade de 24. */
export const statIcon: Record<string, string> = {
  star: '<path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z"/>',
  /** Estrela do repositório: só o contorno, para não parecer a nota daqui. */
  repo: '<path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 17l-5.3 2.8 1.1-5.9-4.3-4.1 5.9-.8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  heart,
  download: '<path d="M10.2 3h3.6v8h4.6L12 17.6 5.6 11h4.6zM4 19h16v2.4H4z"/>',
  visit: '<path d="M13.5 3H21v7.5l-2.8-2.8-6.6 6.6-1.9-1.9 6.6-6.6zM4 6h6v2.6H5.6v9.8h9.8V14H18v7H3V6z"/>',
  bookmark,
  bell,
  comment: talk,
  collection:
    '<path d="M3.9 8.6h10.6a1.6 1.6 0 011.6 1.6v9.4a1.6 1.6 0 01-1.6 1.6H3.9a1.6 1.6 0 01-1.6-1.6v-9.4a1.6 1.6 0 011.6-1.6z"/><path d="M6.8 4.9h12.4a2 2 0 012 2v9.8M9.2 12.2v5.4M6.5 14.9h5.4"/>',
  share:
    '<circle cx="18" cy="5.2" r="2.8"/><circle cx="5.8" cy="12" r="2.8"/><circle cx="18" cy="18.8" r="2.8"/><path d="M8.3 10.6l7.2-4M8.3 13.4l7.2 4"/>',
  calendar:
    '<path fill-rule="evenodd" d="M6.6 1.8h2.6V4h5.6V1.8h2.6V4h2.2a1.9 1.9 0 011.9 1.9v13.8a1.9 1.9 0 01-1.9 1.9H4.4a1.9 1.9 0 01-1.9-1.9V5.9A1.9 1.9 0 014.4 4h2.2zM5 9.4v9.7h14V9.4zm7.6 3.4h4v4h-4z"/>',
  update: '<path d="M12 2.9a9.1 9.1 0 017.9 4.6V4h2.5v8.3h-8.3V9.8h4.1a6.6 6.6 0 10.3 4.1l2.4.7A9.1 9.1 0 1112 2.9z"/>',
  /** Desenho do botão principal: a seta e a bandeja. */
  tray: '<path d="M9.8 2.2h4.4v8.1h5L12 17.5l-7.2-7.2h5zM2.6 15.6h3v3.2h12.8v-3.2h3v6.2H2.6z"/>',
};

export const categoryIcon = (key: string) => categoryIcons[key] ?? categoryIcons.misc ?? "";
