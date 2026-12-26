// Regras do que nunca entra no repositório. Usado pelo pre-commit do Git, pela CI e pelos hooks locais.
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ENV_FILE = /^(\.env|\.dev\.vars)(\..+)?$/i;
const ENV_EXAMPLE = /\.(example|sample|template)$/i;

// Arquivos de jogo, dumps e binários: nunca são código-fonte deste projeto.
const FORBIDDEN_EXT = new Set([
  ".rpf",
  ".asi",
  ".exe",
  ".dll",
  ".msi",
  ".scr",
  ".bat",
  ".cmd",
  ".pkg",
  ".xvc",
  ".msixvc",
  ".iso",
  ".xex",
  ".nsp",
  ".xci",
  ".oiv",
  ".ytd",
  ".yft",
  ".ydr",
  ".ymap",
  ".ytyp",
  ".dmp",
  ".rar",
  ".7z",
]);

const SECRET_PATTERNS = [
  ["chave privada", /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/],
  ["token do GitHub", /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{50,})\b/],
  ["chave AWS ou R2", /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/],
  ["chave do Google", /\bAIza[A-Za-z0-9_-]{35}\b/],
  ["segredo OAuth do Google", /\bGOCSPX-[A-Za-z0-9_-]{20,}\b/],
  ["chave da Brevo", /\bxkeysib-[A-Za-z0-9]{20,}/],
  ["chave do Resend", /\bre_[A-Za-z0-9]{6,}_[A-Za-z0-9]{16,}\b/],
  ["webhook do Discord", /discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]{20,}/],
  [
    "segredo atribuído a variável",
    /\b[A-Z0-9_]*(?:SECRET|TOKEN|PASSWORD|API_KEY|ACCESS_KEY)\b["']?\s*[:=]\s*["']?[A-Za-z0-9+/_-]{24,}/,
  ],
];

/** Motivo do bloqueio pelo caminho, ou null. */
export function checkPath(file) {
  const name = path.win32.basename(String(file));
  if (ENV_FILE.test(name) && !ENV_EXAMPLE.test(name)) {
    return `${name} guarda segredos. Use ${name.replace(/\..*$/, "") || ".env"}.example com valores vazios.`;
  }
  const ext = path.win32.extname(name).toLowerCase();
  if (FORBIDDEN_EXT.has(ext)) {
    return `${name}: arquivos ${ext} (jogo, mod ou binário) não entram no repositório.`;
  }
  return null;
}

/** Motivo do bloqueio pelo conteúdo, ou null. Nunca devolve o segredo. */
export function checkContent(text) {
  for (const [label, pattern] of SECRET_PATTERNS) {
    if (pattern.test(text)) return `O conteúdo parece ter um segredo (${label}).`;
  }
  return null;
}

/** Binário do Windows disfarçado com outra extensão. */
export function checkBytes(buffer) {
  const isExe = buffer.length > 64 && buffer[0] === 0x4d && buffer[1] === 0x5a;
  const isRpf = /^(RPF[0-9]|[0-9]FPR)/.test(buffer.subarray(0, 4).toString("latin1"));
  return isExe || isRpf ? "O conteúdo é um executável ou pacote de jogo." : null;
}

const git = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "buffer", maxBuffer: 64 * 1024 * 1024 });

/** Confere tudo que está preparado para commit, lendo do índice do Git. */
export function checkStaged(cwd = process.cwd()) {
  const files = git(cwd, "diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z")
    .toString("utf8")
    .split("\0")
    .filter(Boolean);
  const problems = [];
  for (const file of files) {
    const byPath = checkPath(file);
    if (byPath) {
      problems.push(byPath);
      continue;
    }
    const blob = git(cwd, "show", `:${file}`);
    const reason = checkBytes(blob) ?? (blob.includes(0) ? null : checkContent(blob.toString("utf8")));
    if (reason) problems.push(`${file}: ${reason}`);
  }
  return problems;
}

/** Tudo que o Git acompanha. Usado pela CI, onde não há nada preparado para commit. */
export const trackedFiles = (cwd = process.cwd()) =>
  git(cwd, "ls-files", "-z").toString("utf8").split("\0").filter(Boolean);

/** Confere arquivos soltos no disco. */
export function checkFiles(files) {
  return files.flatMap((file) => {
    const byPath = checkPath(file);
    if (byPath) return [byPath];
    if (!statSync(file).isFile()) return [];
    const blob = readFileSync(file);
    const reason = checkBytes(blob) ?? (blob.includes(0) ? null : checkContent(blob.toString("utf8")));
    return reason ? [`${file}: ${reason}`] : [];
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const problems =
    args[0] === "--staged" ? checkStaged() : args[0] === "--all" ? checkFiles(trackedFiles()) : checkFiles(args);
  if (problems.length) {
    console.error(`Bloqueado pelo repo-guard:\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
}
