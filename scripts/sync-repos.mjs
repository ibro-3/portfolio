#!/usr/bin/env node
/**
 * Fetches ibro-3's GitHub repos and merges live fields (language, stars,
 * forks, pushed_at, URL) onto the curated entries in src/data/curated.json.
 * Writes src/data/repos.generated.json (committed). Intentionally simple:
 * the list endpoint already returns everything needed, so this is one
 * request — no per-repo waterfall (vercel-react-best-practices: async-parallel).
 *
 * Failure contract: if the fetch or parse fails, the existing output file is
 * left byte-for-byte untouched and the process exits 1. The site therefore
 * always builds from the last good snapshot.
 */
import { readFileSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const OWNER = "ibro-3";
const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(scriptDir, "..");
const DEFAULT_OUTPUT = resolve(repoRoot, "src/data/repos.generated.json");
const CURATED_PATH = resolve(repoRoot, "src/data/curated.json");

/**
 * Merge one raw API repo with its curated entry.
 * Returns null when the repo must not appear on the site: profile meta-repo,
 * forks, archived repos, repos not owned by OWNER, repos with no curated
 * entry (nothing trustworthy to say about them), or hidden entries.
 */
export function mergeRepo(raw, entry) {
  if (!entry || entry.hidden) return null;
  if (raw.owner?.login !== OWNER) return null;
  if (raw.name === OWNER) return null;
  if (raw.fork || raw.archived || raw.private) return null;

  const description = entry.description?.trim() || raw.description?.trim() || "";
  if (!description) return null;

  const project = {
    id: raw.name,
    title: entry.title ?? raw.name,
    description,
    category: entry.category,
    tags: entry.tags ?? [],
    language: raw.language ?? null,
    stars: raw.stargazers_count ?? 0,
    forks: raw.forks_count ?? 0,
    updatedAt: raw.pushed_at,
    url: raw.html_url,
    homepageUrl: entry.homepageUrl ?? (raw.homepage ? raw.homepage : null),
    featured: Boolean(entry.featured),
  };
  if (entry.badge) project.badge = entry.badge;
  if (entry.screenshot) project.screenshot = entry.screenshot;
  return project;
}

/** Featured first, then most recently pushed. Never mutates the input. */
export function buildProjects(rawList, curatedMap) {
  const projects = rawList
    .map((raw) => mergeRepo(raw, curatedMap[raw.name]))
    .filter((p) => p !== null);
  return projects.toSorted((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

/** A sync that yields nothing must never overwrite good committed data. */
export function ensureNonEmpty(projects) {
  if (!projects || projects.length === 0) {
    throw new Error("Refusing to sync an empty project list — keeping existing data.");
  }
  return projects;
}

/** Write via a temp file in the same directory, then rename into place. */
export function writeJsonAtomic(path, content) {
  const tmp = `${path}.tmp-${process.pid}`;
  try {
    writeFileSync(tmp, content);
    renameSync(tmp, path);
  } catch (err) {
    try {
      unlinkSync(tmp);
    } catch {
      /* temp file may not exist if the write itself failed */
    }
    throw err;
  }
}

async function fetchRepos(apiBase) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ibro-3-portfolio-sync",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(`${apiBase}/users/${OWNER}/repos?per_page=100&sort=pushed`, {
    headers,
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`GitHub API responded ${res.status} ${res.statusText}`);
  const body = await res.json();
  if (!Array.isArray(body)) throw new Error("GitHub API did not return a repo list");
  return body;
}

async function main(argv) {
  const check = argv.includes("--check");
  const outputFlag = argv.indexOf("--output");
  const outputPath =
    outputFlag >= 0 && argv[outputFlag + 1] ? resolve(argv[outputFlag + 1]) : DEFAULT_OUTPUT;

  const apiBase = process.env.GITHUB_API_BASE ?? "https://api.github.com";
  const curatedMap = JSON.parse(readFileSync(CURATED_PATH, "utf8"));
  const rawList = await fetchRepos(apiBase);
  const projects = ensureNonEmpty(buildProjects(rawList, curatedMap));
  const next = `${JSON.stringify(projects, null, 2)}\n`;

  if (check) {
    let current = "";
    try {
      current = readFileSync(outputPath, "utf8");
    } catch {
      current = "";
    }
    if (current !== next) {
      console.error(`Out of date: ${outputPath} differs from a fresh sync. Run: npm run sync`);
      process.exit(1);
    }
    console.log(`Up to date: ${projects.length} projects.`);
    return;
  }

  writeJsonAtomic(outputPath, next);
  console.log(`Wrote ${projects.length} projects to ${outputPath}`);
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main(process.argv.slice(2)).catch((err) => {
    console.error(`Sync failed, leaving existing data untouched: ${err.message}`);
    process.exit(1);
  });
}
