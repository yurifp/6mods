import { listThreads, type ModPage, type Thread } from "@6mods/catalog";
import { type CommentKind, urls } from "@6mods/core";
import type { AstroGlobal } from "astro";
import { signInPath } from "./gate.ts";
import { type FoundMod, findMod } from "./mod.ts";

// Sem contas, dá para ler as conversas. Curtir, dar nota e comentar levam ao aviso de que esta parte ainda não abriu.

type Page = Pick<AstroGlobal, "params" | "locals" | "url" | "redirect" | "request">;

export interface Reaction {
  stars: number | null;
  liked: boolean;
  isOwn: boolean;
}
export interface Community {
  reaction: Reaction;
  threads: Thread[];
}

export const getCommunity = async (_page: Page, found: ModPage): Promise<Community> => ({
  reaction: { stars: null, liked: false, isOwn: false },
  threads: listThreads(found, "comment", { limit: 3 }).threads,
});

const toSignIn = ({ locals, url, redirect }: Page) => redirect(signInPath(locals.locale, url.pathname), 303);

export const react = async (page: Page, _modId: number): Promise<Response | string> => toSignIn(page);

export interface Board {
  found: Extract<FoundMod, { removed: null }>;
  kind: CommentKind;
  /** Endereço desta lista, sem parâmetros. */
  path: string;
  threads: Thread[];
  /** Próxima página. */
  before: number | null;
  /** Só uma conversa na tela. */
  isSingle: boolean;
  canModerate: boolean;
  canResolve: boolean;
}

/** Página de comentários ou de bugs de um mod. */
export async function openBoard(page: Page, kind: CommentKind): Promise<Board | Response> {
  const { params, locals, url, request, redirect } = page;
  const { locale, mature } = locals;
  const found = await findMod(page, (l, game, mod) => urls.board(l, game, mod, kind));
  if (found instanceof Response) return found;
  const slug = found.game.labels[locale].slug;
  // Removido e 18+ têm aviso próprio, na página do mod.
  if (!found.page || (found.page.mod.contentRating === "mature" && !mature))
    return redirect(urls.mod(locale, slug, params.mod ?? ""), 303);
  const query = url.searchParams;
  if (request.method === "POST" || query.has("reply") || query.has("edit")) return toSignIn(page);

  const path = urls.board(locale, slug, found.page.mod.slug, kind);
  const root = Number(query.get("thread")) || undefined;
  const list = listThreads(found.page, kind, { root, before: Number(query.get("before")) || undefined });
  if (root && !list.threads.length) return redirect(path, 303);
  return { found, kind, path, ...list, isSingle: root !== undefined, canModerate: false, canResolve: false };
}
