import type { CompatLabel, ContentRating, HostingMode, Locale, Permission, Reason } from "@6mods/core";

export interface Label {
  slug: string;
  name: string;
  description: string | null;
}
export type Labels = Record<Locale, Label>;

export interface Category {
  id: number;
  key: string;
  modsCount: number;
  matureCount: number;
  labels: Labels;
}
export interface Game {
  id: number;
  key: string;
  hostingMode: HostingMode;
  labels: Labels;
  categories: Category[];
}
export interface Tag {
  id: number;
  key: string;
  labels: Labels;
}

export interface Mod {
  id: number;
  gameId: number;
  categoryId: number;
  slug: string;
  title: string;
  summary: string;
  descriptionHtml: string;
  installHtml: string | null;
  originalLocale: Locale;
  compatLabel: CompatLabel;
  contentRating: ContentRating;
  permission: Permission;
  gameVersion: string | null;
  usesAi: boolean;
  openSource: boolean;
  downloadsTotal: number;
  downloadsWeek: number;
  ratingAvg: number;
  ratingCount: number;
  ratingScore: number;
  featuredAt: number | null;
  publishedAt: number;
  updatedAt: number;
}
export interface Creator {
  id: number;
  slug: string;
  name: string;
  url: string | null;
  verifiedAt: number | null;
}
export interface Image {
  bucketKey: string;
  alt: string;
  width: number;
  height: number;
}
export interface Version {
  id: number;
  version: string;
  changelog: string | null;
  createdAt: number;
}
export interface FileInfo {
  name: string;
  size: number;
  sha256: string;
  scanStatus: "clean";
  scannedAt: number | null;
}
export interface Link {
  kind: "creator" | "repository" | "download" | "video";
  url: string;
  lastCheckedAt: number | null;
  failCount: number;
}

/** Tudo que a página de um mod mostra. */
export interface ModPage {
  mod: Mod;
  creator: Creator;
  images: Image[];
  credits: { name: string; role: string | null }[];
  requirements: { name: string; optional: boolean; requiredModId: number | null; url: string | null }[];
  versions: { version: Version; file?: FileInfo }[];
  links: Link[];
  tagIds: number[];
}

/** O que um cartão de mod precisa. */
export interface ModCard extends Omit<Mod, "descriptionHtml" | "installHtml"> {
  creatorSlug: string;
  creatorName: string;
  coverKey: string | null;
  coverAlt: string | null;
  coverWidth: number | null;
  coverHeight: number | null;
}

export interface Removed {
  gameId: number;
  slug: string;
  reason: Reason | null;
  at: number | null;
}
export interface LogEntry {
  id: number;
  action: string;
  reason: Reason | null;
  createdAt: number;
  gameId: number | null;
}

/** O catálogo inteiro, lido de data/catalog.json. */
export interface Db {
  games: Game[];
  tags: Tag[];
  mods: ModPage[];
  removed: Removed[];
  log: LogEntry[];
}
