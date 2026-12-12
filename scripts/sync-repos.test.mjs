import { execFile } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { describe, expect, it } from "vitest";
import { buildProjects, ensureNonEmpty, mergeRepo, writeJsonAtomic } from "./sync-repos.mjs";

const execFileAsync = promisify(execFile);

function rawRepo(overrides = {}) {
  return {
    name: "nowpill",
    full_name: "ibro-3/nowpill",
    description: "",
    language: "Dart",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/ibro-3/nowpill",
    homepage: "",
    topics: ["flutter"],
    pushed_at: "2026-12-05T00:00:00Z",
    fork: false,
    archived: false,
    owner: { login: "ibro-3" },
    ...overrides,
  };
}

const curatedEntry = {
  title: "NowPill",
  description: "Curated offline habit tracker copy.",
  category: "flutter",
  tags: ["Flutter"],
  featured: true,
};

describe("mergeRepo", () => {
  it("keeps the curated description when the API description is empty", () => {
    const project = mergeRepo(rawRepo(), curatedEntry);
    expect(project.description).toBe("Curated offline habit tracker copy.");
    expect(project.title).toBe("NowPill");
    expect(project.language).toBe("Dart");
  });

  it("prefers API homepage only when curated homepage is not set", () => {
    expect(mergeRepo(rawRepo({ homepage: "https://example.com" }), curatedEntry).homepageUrl).toBe(
      "https://example.com",
    );
    expect(mergeRepo(rawRepo(), curatedEntry).homepageUrl).toBeNull();
  });

  it("returns null for the profile meta-repo, forks, archived and non-owned repos", () => {
    expect(mergeRepo(rawRepo({ name: "ibro-3" }), curatedEntry)).toBeNull();
    expect(mergeRepo(rawRepo({ fork: true }), curatedEntry)).toBeNull();
    expect(mergeRepo(rawRepo({ archived: true }), curatedEntry)).toBeNull();
    expect(mergeRepo(rawRepo({ private: true }), curatedEntry)).toBeNull();
    expect(mergeRepo(rawRepo({ owner: { login: "someone-else" } }), curatedEntry)).toBeNull();
  });

  it("returns null for repos with no curated entry and no API description", () => {
    expect(mergeRepo(rawRepo({ name: "mystery" }), undefined)).toBeNull();
  });

  it("falls back to the API description when curated copy is blank, and excludes when both are blank", () => {
    const blankCurated = { ...curatedEntry, description: "   " };
    expect(mergeRepo(rawRepo({ description: "API description" }), blankCurated).description).toBe(
      "API description",
    );
    expect(mergeRepo(rawRepo({ description: "" }), blankCurated)).toBeNull();
  });
});

describe("write guards", () => {
  it("ensureNonEmpty throws on an empty project list so a bad sync cannot blank the site", () => {
    expect(() => ensureNonEmpty([])).toThrow(/empty/);
    expect(ensureNonEmpty([{ id: "x" }])).toHaveLength(1);
  });

  it("writeJsonAtomic writes the full content and leaves no temp file behind", () => {
    const dir = mkdtempSync(join(tmpdir(), "sync-atomic-"));
    const out = join(dir, "repos.generated.json");
    writeFileSync(out, "OLD\n");
    writeJsonAtomic(out, "NEW\n");
    expect(readFileSync(out, "utf8")).toBe("NEW\n");
    expect(readFileSync(out, "utf8")).not.toContain("OLD");
    expect(readdirSync(dir)).toEqual(["repos.generated.json"]);
  });
});

describe("buildProjects", () => {
  it("sorts featured first, then most recently updated, without mutating input", () => {
    const input = [
      rawRepo({ name: "tasks", pushed_at: "2026-01-01T00:00:00Z" }),
      rawRepo({ name: "crm", pushed_at: "2026-06-01T00:00:00Z" }),
    ];
    const curatedMap = {
      tasks: { ...curatedEntry, title: "Tasks", featured: false },
      crm: { ...curatedEntry, title: "CRM", featured: true },
    };
    const snapshot = JSON.stringify(input);
    const result = buildProjects(input, curatedMap);
    expect(result.map((p) => p.id)).toEqual(["crm", "tasks"]);
    expect(JSON.stringify(input)).toBe(snapshot);
  });
});

describe("sync CLI failure fallback", () => {
  it("exits non-zero and leaves the existing output file untouched when the API is unreachable", async () => {
    const dir = mkdtempSync(join(tmpdir(), "sync-test-"));
    const out = join(dir, "repos.generated.json");
    writeFileSync(out, "SENTINEL\n");

    await expect(
      execFileAsync("node", ["scripts/sync-repos.mjs", "--output", out], {
        cwd: new URL("..", import.meta.url).pathname,
        env: { ...process.env, GITHUB_API_BASE: "http://127.0.0.1:9" },
        timeout: 20000,
      }),
    ).rejects.toMatchObject({ code: 1 });

    expect(readFileSync(out, "utf8")).toBe("SENTINEL\n");
  });
});
