// Desenhos próprios do 6MODS, em uma grade de 48. Cores pelas classes em styles/global.css:
// c = cor do texto, a = cor de apoio, s = fundo do botão; l* = só contorno.

export const shield =
  '<svg viewBox="0 0 48 48" aria-hidden="true"><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#cba6ff"/><stop offset=".45" stop-color="#ff6f91"/><stop offset=".72" stop-color="#ff6a4d"/><stop offset="1" stop-color="#ffc233"/></linearGradient><path d="M9 4c5 4 10 4 15 0 5 4 10 4 15 0l6 8c-4 5-3 9-1 14 3 9-5 15-20 20C9 41 1 35 4 26c2-5 3-9-1-14z" fill="url(#dusk)"/><path d="M28.6 12.5l-4.4 6.7c5.6-.4 9.6 3.3 9.6 8.6 0 5.4-4.1 9.2-9.8 9.2s-9.8-3.8-9.8-9.1c0-2.7 1-4.9 2.5-7.2l5.4-8.2zM24 24.3a3.6 3.6 0 100 7.3 3.6 3.6 0 000-7.3z" fill="#1d1028" fill-rule="evenodd"/></svg>';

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

/** Ícones pequenos dos números de um mod, em uma grade de 24. */
export const statIcon: Record<string, string> = {
  star: '<path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z"/>',
  heart:
    '<path d="M12 20.8l-1.6-1.4C5 14.6 2.4 12.2 2.4 8.7A5.2 5.2 0 017.7 3.4c1.7 0 3.3.8 4.3 2.1a5.6 5.6 0 014.3-2.1 5.2 5.2 0 015.3 5.3c0 3.5-2.6 5.9-8 10.7z"/>',
  download: '<path d="M10.2 3h3.6v8h4.6L12 17.6 5.6 11h4.6zM4 19h16v2.4H4z"/>',
  visit: '<path d="M13.5 3H21v7.5l-2.8-2.8-6.6 6.6-1.9-1.9 6.6-6.6zM4 6h6v2.6H5.6v9.8h9.8V14H18v7H3V6z"/>',
};

export const categoryIcon = (key: string) => categoryIcons[key] ?? categoryIcons.misc ?? "";
