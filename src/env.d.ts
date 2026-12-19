declare namespace App {
  interface Locals {
    locale: import("@6mods/core").Locale;
    /** Filtro de conteúdo adulto ligado por quem visita. */
    mature: boolean;
    /** Endereço público do site, sem barra no fim. */
    origin: string;
    db: import("@6mods/catalog").Db;
    /** Nesta versão ninguém entra. */
    user: null;
  }
}
