import { safeReturnPath } from "@6mods/core";
import type { APIRoute } from "astro";
import { cookieNames } from "../../../lib/request.ts";

const YEAR = 365 * 24 * 60 * 60;

/** Liga e desliga o filtro adulto. O Astro já recusa formulário vindo de outra origem. */
export const POST: APIRoute = async ({ request, cookies, url, redirect }) => {
  const form = await request.formData();
  const on = form.get("value") === "1";
  // Legível por script: a página estática mostra o botão certo a partir deste cookie.
  cookies.set(cookieNames.mature, on ? "1" : "", {
    path: "/",
    maxAge: on ? YEAR : 0,
    sameSite: "lax",
    secure: url.protocol === "https:",
  });
  return redirect(safeReturnPath(form.get("return")), 303);
};
