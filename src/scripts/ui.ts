// Melhorias pequenas. Sem este arquivo o site continua funcionando.

const $ = <T = Element>(selector: string) => document.querySelector(selector) as T | null;

// Janelas: navegadores sem `command` nos botões usam este caminho.
if (!("commandForElement" in HTMLButtonElement.prototype)) {
  document.addEventListener("click", (event) => {
    const button = (event.target as Element).closest("button[commandfor]");
    const dialog = document.getElementById(button?.getAttribute("commandfor") ?? "");
    if (!(dialog instanceof HTMLDialogElement)) return;
    if (button?.getAttribute("command") === "close") dialog.close();
    else dialog.showModal();
  });
}

// Página estática não sabe se o filtro adulto está ligado. O cookie sabe.
const [matureOff, matureOn] = [$<HTMLElement>("button[data-mature]"), $<HTMLElement>("form[data-mature]")];
if (matureOff && matureOn && /(^|; )mature=1(;|$)/.test(document.cookie)) {
  matureOff.hidden = true;
  matureOn.hidden = false;
}

// Menu do celular
const burger = $<HTMLButtonElement>(".burger");
const more = $("#more");
if (burger && more) {
  const setMenu = (open: boolean) => {
    more.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  const isOpen = () => more.classList.contains("open");
  burger.addEventListener("click", () => setMenu(!isOpen()));
  document.addEventListener("click", (event) => {
    const target = event.target as Element;
    if (!target.closest("#more, .burger") || target.closest("#more [commandfor]")) setMenu(false);
    for (const menu of document.querySelectorAll(".lang[open]"))
      if (!menu.contains(target)) menu.removeAttribute("open");
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const lang = $<HTMLDetailsElement>(".lang[open]");
    if (lang) {
      lang.open = false;
      lang.querySelector("summary")?.focus();
    } else if (isOpen()) {
      setMenu(false);
      burger.focus();
    }
  });
}

// Idioma escolhido à mão vale nas próximas visitas à raiz do site.
document.addEventListener("click", (event) => {
  const locale = (event.target as Element).closest<HTMLElement>("[data-locale]")?.dataset.locale;
  if (!locale) return;
  const secure = location.protocol === "https:" ? "; secure" : "";
  // biome-ignore lint/suspicious/noDocumentCookie: a Cookie Store API ainda não existe em todos os navegadores
  document.cookie = `locale=${locale}; path=/; max-age=31536000; samesite=lax${secure}`;
});

// Categoria aberta sempre visível na barra rolável
const current = $<HTMLElement>(".hotbar [aria-current]");
const bar = $<HTMLElement>(".hotbar ul");
if (current && bar) bar.scrollLeft = current.offsetLeft - (bar.clientWidth - current.offsetWidth) / 2;

// Lista: ordenar já aplica, e os campos vazios não sujam o endereço.
const filters = $<HTMLFormElement>("#filters");
if (filters) {
  $<HTMLSelectElement>("select[name=sort]")?.addEventListener("change", () => filters.requestSubmit());
  filters.addEventListener("submit", () => {
    for (const field of filters.elements) {
      if (field instanceof HTMLSelectElement && field.selectedIndex === 0) field.disabled = true;
    }
  });
  // Voltar do navegador devolve os campos ao normal.
  addEventListener("pageshow", () => {
    for (const field of filters.elements) if (field instanceof HTMLSelectElement) field.disabled = false;
  });
}
// Navegador sem ::details-content não abre os filtros só com CSS na tela larga.
const panel = $<HTMLDetailsElement>("details.filters");
if (panel && !CSS.supports("selector(::details-content)")) {
  const wide = matchMedia("(min-width: 60.01rem)");
  const sync = () => {
    panel.open = wide.matches;
  };
  wide.addEventListener("change", sync);
  sync();
}

// Abas dos populares. Sem script, cada uma é um link para a lista completa naquela ordem.
for (const root of document.querySelectorAll("[data-tabs]")) {
  const tabs = [...root.querySelectorAll<HTMLAnchorElement>("[data-panel]")];
  const panelOf = (tab: HTMLElement) => document.getElementById(tab.dataset.panel ?? "");
  const select = (tab: HTMLElement) => {
    for (const item of tabs) {
      const isOn = item === tab;
      item.classList.toggle("on", isOn);
      item.setAttribute("aria-selected", String(isOn));
      item.tabIndex = isOn ? 0 : -1;
      const panel = panelOf(item);
      if (panel) panel.hidden = !isOn;
    }
  };
  tabs[0]?.parentElement?.setAttribute("role", "tablist");
  for (const [index, tab] of tabs.entries()) {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", tab.dataset.panel ?? "");
    panelOf(tab)?.setAttribute("role", "tabpanel");
    panelOf(tab)?.setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", (event) => {
      // Ctrl, Shift ou botão do meio: a pessoa quer a lista em outra aba do navegador.
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      select(tab);
    });
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (event.key === " ") event.preventDefault();
      const next = event.key === " " ? tab : step && tabs[(index + step + tabs.length) % tabs.length];
      if (!next) return;
      select(next);
      next.focus();
    });
  }
  if (tabs[0]) select(tabs[0]);
}

// Destaques: a lista ao lado troca o grande. Quem marca o tempo é a animação da faixa, no CSS: com o mouse em cima, com
// o botão de pausa ou com menos movimento pedido no aparelho, ela para, e a troca também.
const featured = $<HTMLElement>(".spotlight");
const hold = featured?.querySelector<HTMLButtonElement>(".hold");
if (featured && hold) {
  const slides = [...featured.querySelectorAll<HTMLElement>(".slides > li")];
  const picks = [...featured.querySelectorAll<HTMLAnchorElement>(".pick-link")];
  const show = (index: number) => {
    for (const [place, slide] of slides.entries()) slide.hidden = place !== index;
    for (const [place, pick] of picks.entries()) pick.classList.toggle("on", place === index);
    // A foto seguinte já vai chegando.
    const next = slides[(index + 1) % slides.length]?.querySelector("img");
    if (next) next.loading = "eager";
  };
  for (const [index, pick] of picks.entries()) {
    const isOn = () => pick.classList.contains("on");
    pick.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" && !isOn()) show(index);
    });
    pick.addEventListener("focus", () => !isOn() && show(index));
    // Em tela estreita só aparece a miniatura: o toque mostra o mod, e o nome dele leva à página.
    pick.addEventListener("click", (event) => {
      if (!matchMedia("(max-width: 60rem)").matches || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      show(index);
    });
    pick.addEventListener("animationend", () => show((index + 1) % picks.length));
  }
  const names = [hold.querySelector("span")?.textContent ?? "", hold.dataset.play ?? ""];
  hold.addEventListener("click", () => {
    const isHeld = featured.classList.toggle("held");
    const name = hold.querySelector("span");
    if (name) name.textContent = names[Number(isHeld)] ?? "";
  });
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    hold.hidden = false;
    addEventListener("load", () => {
      show(0);
      featured.classList.add("playing");
    });
  }
}

// Galeria: a miniatura troca a imagem grande. Sem script, o link abre a imagem.
const stage = $<HTMLImageElement>(".media > img");
$(".thumbs")?.addEventListener("click", (event) => {
  const link = (event.target as Element).closest("a");
  if (!link || !stage) return;
  event.preventDefault();
  stage.srcset = link.dataset.srcset ?? "";
  stage.src = link.href;
  stage.alt = link.dataset.alt ?? "";
  $(".thumbs [aria-current]")?.removeAttribute("aria-current");
  link.setAttribute("aria-current", "true");
});

// Partes da página do mod. Sem script, a aba é um link e o CSS abre a parte do endereço. Daqui em diante, a tela não pula.
const parts = $(".parts");
if (parts) {
  const tabs = [...parts.querySelectorAll<HTMLAnchorElement>(".tabs a")];
  const first = tabs.find((tab) => tab.hasAttribute("aria-current"));
  const targetOf = (hash: string) => document.getElementById(hash.slice(1));
  const partOf = (hash: string) => targetOf(hash)?.closest<HTMLElement>(".parts > section");
  const show = (part: Element | null | undefined) => {
    if (!part) return;
    for (const item of parts.querySelectorAll(":scope > section")) item.classList.toggle("on", item === part);
    for (const tab of tabs) {
      if (tab.hash === `#${part.id}`) tab.setAttribute("aria-current", "true");
      else tab.removeAttribute("aria-current");
    }
  };
  const fromAddress = () => {
    const part = partOf(location.hash);
    // Ponto fora das partes, como o da nota, não troca o que está aberto.
    if (part || !targetOf(location.hash)) show(part ?? (first && partOf(first.hash)));
  };
  fromAddress();
  parts.classList.add("moving");
  addEventListener("popstate", fromAddress);
  document.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[href^='#']");
    const part = link && partOf(link.hash);
    if (!part || event.ctrlKey || event.metaKey || event.shiftKey) return;
    show(part);
    // Link de outro ponto da página segue o caminho normal e rola até a parte, que agora está à vista.
    if (!tabs.includes(link)) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
  });
}

// Compartilhar: o menu do aparelho ou, onde não há, copiar o endereço.
document.addEventListener("click", async (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>("[data-share]");
  const label = button?.querySelector("span");
  if (!button || !label) return;
  const url = location.origin + location.pathname;
  try {
    if (navigator.share) await navigator.share({ title: button.dataset.title ?? document.title, url });
    else {
      await navigator.clipboard.writeText(url);
      label.textContent = button.dataset.share ?? "";
    }
  } catch {
    // A pessoa fechou o menu ou o navegador não deixou copiar: nada mudou.
  }
});

// Curtir e dar nota sem recarregar: a resposta é a página inteira, e só este bloco e a média no título são trocados.
document.addEventListener("submit", async (event) => {
  const form = event.target as HTMLFormElement;
  const block = form.closest("#react");
  const button = event.submitter as HTMLButtonElement | null;
  if (!block || !button) return;
  event.preventDefault();
  const body = new FormData(form, button);
  block.setAttribute("aria-busy", "true");
  try {
    const response = await fetch(form.action, { method: "POST", body });
    const answer = new DOMParser().parseFromString(await response.text(), "text/html");
    const next = answer.querySelector("#react");
    // Sem o bloco na resposta, é a página de entrada: vai para lá.
    if (!next) return location.assign(response.url);
    // A lista de coleções continua aberta: dá para pôr o mod em mais de uma.
    const list = next.querySelector("details");
    if (list && block.querySelector("details[open]")) list.open = true;
    block.replaceWith(next);
    const score = answer.querySelector(".scores");
    if (score) $(".scores")?.replaceWith(score);
    const [same] = [`[name="${button.name}"][value="${button.value}"]`, `[name="${button.name}"]`]
      .map((selector) => next.querySelector<HTMLElement>(selector))
      .filter((item) => item !== null);
    same?.focus();
  } catch {
    // Sem rede: o envio comum, que passa direto por aqui, mostra o erro do navegador.
    block.removeAttribute("id");
    form.requestSubmit(button);
  }
});

// Botão principal fixo no celular, só depois que o original sai da tela.
const sticky = $(".sticky");
const primary = $(".act .primary");
if (sticky && primary) {
  new IntersectionObserver(([entry]) => {
    if (entry) sticky.classList.toggle("on", !entry.isIntersecting && entry.boundingClientRect.top < 0);
  }).observe(primary);
}

export {};
