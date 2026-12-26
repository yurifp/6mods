import type {
  BugState,
  CommentKind,
  CommentStatus,
  CompatLabel,
  ContentRating,
  HostingMode,
  Locale,
  Permission,
  Reason,
} from "@6mods/core";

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
  status: "published";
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
  onGithub: boolean;
  /** O criador não cadastrou o mod aqui: só link e crédito. */
  external: boolean;
  /** Estrelas no repositório do mod. */
  repoStars: number;
  downloadsTotal: number;
  downloadsWeek: number;
  ratingAvg: number;
  ratingCount: number;
  ratingScore: number;
  likesCount: number;
  commentsCount: number;
  bugsOpen: number;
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
  id: number;
  uploadId: null;
  isReady: number;
  name: string;
  size: number;
  sha256: string;
  scanStatus: "clean";
  scannedAt: number | null;
}
export interface Link {
  id: number;
  kind: "creator" | "repository" | "download" | "video";
  url: string;
  lastCheckedAt: number | null;
  failCount: number;
}

/** Um comentário como está no catálogo. */
export interface CommentRow {
  id: number;
  parentId: number | null;
  rootId: number;
  level: number;
  kind: CommentKind;
  status: CommentStatus;
  bugState: BugState | null;
  version: string | null;
  body: string;
  handle: string;
  role: "user" | "moderator" | "admin";
  xp: number;
  isModAuthor: boolean;
  createdAt: number;
  editedAt: number | null;
}
/** Um comentário como a página mostra, com as respostas dentro. */
export interface CommentView extends Omit<CommentRow, "handle" | "role" | "xp" | "isModAuthor"> {
  author: { handle: string; role: CommentRow["role"]; level: number; hasProfile: boolean; isModAuthor: boolean } | null;
  reason: Reason | null;
  isOwn: boolean;
  replies: CommentView[];
}
export interface Thread {
  comment: CommentView;
  /** Respostas que ficaram de fora desta página. */
  more: number;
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
  comments: CommentRow[];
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
  version: string | null;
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
