import { type Locale, urls } from "@6mods/core";

/** Entrar e criar conta levam ao aviso de que esta parte ainda não abriu. */
export const signInPath = (locale: Locale, _back: string) => urls.page(locale, "sign-in");
export const signUpPath = signInPath;
