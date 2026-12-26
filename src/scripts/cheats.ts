// Cheats: busca na hora e o grupo que está na tela aceso na barra. Sem script, a busca não aparece e os atalhos funcionam.
import { fold, matches } from "../lib/cheat-search.ts";

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector);
const codes = $("#codes");
const form = $<HTMLFormElement>("#cheat-find");
const field = $<HTMLInputElement>("#cheat-query");
const found = $("#cheat-found");
const shortcuts = $(".cheat-bar ul");
const number = new Intl.NumberFormat(document.documentElement.lang);

const groups = [...document.querySelectorAll<HTMLElement>(".cheat-group")].map((section) => ({
  section,
  shortcut: shortcuts?.querySelector<HTMLAnchorElement>(`a[href="#${section.id}"]`),
  cards: [...section.querySelectorAll<HTMLElement>(".cheat")].map((card) => ({
    card,
    // O nome do grupo também conta: quem escreve "armas" vê todas.
    text: fold(
      [section.querySelector("h2"), card.querySelector("h3"), card.querySelector(".effect")]
        .map((item) => item?.textContent)
        .join(" "),
    ),
  })),
}));

function filter() {
  if (!codes || !form || !field || !found) return;
  const query = field.value.trim();
  let total = 0;
  for (const { section, shortcut, cards } of groups) {
    let count = 0;
    for (const { card, text } of cards) {
      card.hidden = !matches(query, text);
      if (!card.hidden) count += 1;
    }
    total += count;
    section.hidden = count === 0;
    const [item, badge] = [shortcut?.closest("li"), shortcut?.querySelector("span")];
    if (item) item.hidden = count === 0;
    if (badge) badge.textContent = number.format(count);
  }
  const { found: some = "{n}", none = "" } = form.dataset;
  found.textContent = query ? (total ? some.replace("{n}", number.format(total)) : none) : "";
  // A lista encolheu: sem isto, quem buscou no meio da página cairia nas perguntas.
  if (codes.getBoundingClientRect().top < 0) codes.scrollIntoView();
}

if (form && field) {
  form.hidden = false;
  field.addEventListener("input", filter);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    // Fecha o teclado do celular, que cobre a lista.
    field.blur();
  });
  // O navegador devolve o que estava escrito quando a pessoa volta para a página.
  addEventListener("pageshow", () => {
    if (field.value) filter();
  });
}

// Uma linha a um terço da tela: o grupo que passa por ela é o que a pessoa está lendo.
const reading = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const shortcut = groups.find(({ section }) => section === target)?.shortcut;
      if (!shortcut) continue;
      if (!isIntersecting) shortcut.removeAttribute("aria-current");
      else {
        shortcut.setAttribute("aria-current", "true");
        if (!shortcuts) continue;
        const [link, bar] = [shortcut.getBoundingClientRect(), shortcuts.getBoundingClientRect()];
        shortcuts.scrollLeft += link.left + link.width / 2 - bar.left - bar.width / 2;
      }
    }
  },
  { rootMargin: "-33% 0px -66% 0px" },
);
for (const { section } of groups) reading.observe(section);
