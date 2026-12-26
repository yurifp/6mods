import { listThreads, type Thread } from "@6mods/catalog";
import { type CommentKind, urls } from "@6mods/core";
import type { AstroGlobal } from "astro";
import { signInPath } from "./gate.ts";
import { type FoundMod, findMod } from "./mod.ts";

// Sem contas, dá para ler as conversas. Curtir, salvar, seguir, dar nota e comentar levam ao aviso de que esta parte ainda não abriu.

type Page = Pick<AstroGlobal, "params" | "locals" | "url" | "redirect" | "request">;

export interface Reaction {
  stars: number | null;
  liked: boolean;
  saved: boolean;
  following: boolean;
  isOwn: boolean;
}
/** Conversas, na página do mod ou na página própria. */
export interface Talk {
  kind: CommentKind;
  /** Página em que a pessoa está, sem parâmetros. */
  path: string;
  /** Na página do mod: só as conversas mais novas. */
  isShort: boolean;
  threads: Thread[];
  /** Próxima página. */
  before: number | null;
  /** Só uma conversa na tela. */
  isSingle: boolean;
  canModerate: boolean;
  canResolve: boolean;
}
export interface Community {
  reaction: Reaction;
  error: string | undefined;
  talk: Talk;
}
export interface Board extends Talk {
  found: Found;
}
type Found = Extract<FoundMod, { removed: null }>;

const NOTHING = { stars: null, liked: false, saved: false, following: false, isOwn: false };
const READ_ONLY = { canModerate: false, canResolve: false };

const toSignIn = ({ locals, url, redirect }: Page) => redirect(signInPath(locals.locale, url.pathname), 303);
/** Responder, corrigir e mandar qualquer formulário pedem conta. */
const asksAccount = ({ request, url }: Page) =>
  request.method === "POST" || url.searchParams.has("reply") || url.searchParams.has("edit");

/** Nulo com o filtro adulto desligado: a página do mod mostra só o aviso. */
export async function openCommunity(page: Page, { game, page: found }: Found): Promise<Community | Response | null> {
  const { locale, mature } = page.locals;
  if (found.mod.contentRating === "mature" && !mature) return null;
  if (asksAccount(page)) return toSignIn(page);
  const path = urls.mod(locale, game.labels[locale].slug, found.mod.slug);
  const list = listThreads(found, "comment", { limit: 5 });
  return {
    reaction: NOTHING,
    error: undefined,
    talk: { ...list, ...READ_ONLY, kind: "comment", path, isShort: true, isSingle: false },
  };
}

/** Página de comentários ou de bugs de um mod. */
export async function openBoard(page: Page, kind: CommentKind): Promise<Board | Response> {
  const { params, locals, url, redirect } = page;
  const { locale, mature } = locals;
  const found = await findMod(page, (l, game, mod) => urls.board(l, game, mod, kind));
  if (found instanceof Response) return found;
  const slug = found.game.labels[locale].slug;
  // Removido e 18+ têm aviso próprio, na página do mod.
  if (!found.page || (found.page.mod.contentRating === "mature" && !mature))
    return redirect(urls.mod(locale, slug, params.mod ?? ""), 303);
  const query = url.searchParams;
  if (asksAccount(page)) return toSignIn(page);

  const path = urls.board(locale, slug, found.page.mod.slug, kind);
  const root = Number(query.get("thread")) || undefined;
  const list = listThreads(found.page, kind, { root, before: Number(query.get("before")) || undefined });
  if (root && !list.threads.length) return redirect(path, 303);
  return { ...list, ...READ_ONLY, found, kind, path, isShort: false, isSingle: root !== undefined };
}
