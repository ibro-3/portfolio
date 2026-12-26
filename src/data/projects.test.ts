import { describe, expect, it } from "vitest";
import curated from "./curated.json";
import { CATEGORY_FILTERS, filterProjects, type Project } from "./projects";

const CATEGORIES = ["flutter", "react-web", "python-ml", "rust-desktop", "go"];

describe("curated content", () => {
  it("every curated repo has a non-empty description of at most 160 characters", () => {
    for (const [name, entry] of Object.entries(curated)) {
      expect(entry.description.length, name).toBeGreaterThan(0);
      expect(entry.description.length, name).toBeLessThanOrEqual(160);
      expect(CATEGORIES, name).toContain(entry.category);
    }
  });

  it("curated repo names are unique (object keys)", () => {
    const names = Object.keys(curated);
    expect(new Set(names).size).toBe(names.length);
  });

  it("covers the repos that need curated copy because the API description is empty", () => {
    for (const name of ["nowpill", "wishare", "mailin", "material3-github-profile", "ydj2"]) {
      expect(curated, name).toHaveProperty(name);
    }
  });

  it("keeps deliberately hidden repos out of the curated set", () => {
    expect(curated).not.toHaveProperty("student-depression-regression");
  });

  it("has an editorial filter for Go projects", () => {
    expect(CATEGORY_FILTERS.map((c) => c.id)).toContain("go");
  });

  it("curates the most active and recent repositories", () => {
    for (const name of [
      "nowpill",
      "mailin",
      "ytdlp",
      "wishare",
      "snarf",
      "amux",
      "ydj2",
      "material3-github-profile",
    ]) {
      expect(curated, name).toHaveProperty(name);
    }
  });
});

const fixture: Project[] = [
  {
    id: "nowpill",
    title: "NowPill",
    description: "Offline habit tracker",
    category: "flutter",
    tags: ["Flutter"],
    language: "Dart",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-05T00:00:00Z",
    url: "https://github.com/ibro-3/nowpill",
    homepageUrl: null,
    featured: true,
  },
  {
    id: "crm",
    title: "CRM",
    description: "Django and React CRM",
    category: "react-web",
    tags: ["Django", "React"],
    language: "JavaScript",
    stars: 2,
    forks: 0,
    updatedAt: "2026-04-29T00:00:00Z",
    url: "https://github.com/ibro-3/crm",
    homepageUrl: null,
    featured: true,
  },
];

describe("filterProjects", () => {
  it("returns only projects in the selected category", () => {
    expect(filterProjects(fixture, { category: "flutter", query: "" }).map((p) => p.id)).toEqual(["nowpill"]);
  });

  it("matches the query case-insensitively against title, description and tags", () => {
    expect(filterProjects(fixture, { category: "all", query: "DJANGO" }).map((p) => p.id)).toEqual(["crm"]);
    expect(filterProjects(fixture, { category: "all", query: "habit" }).map((p) => p.id)).toEqual(["nowpill"]);
  });

  it("returns an empty array when nothing matches (drives the empty state)", () => {
    expect(filterProjects(fixture, { category: "all", query: "no-such-thing" })).toEqual([]);
    expect(filterProjects(fixture, { category: "python-ml", query: "" })).toEqual([]);
  });

  it("does not mutate the input array when filtering", () => {
    const copy = [...fixture];
    filterProjects(fixture, { category: "all", query: "" });
    expect(fixture).toEqual(copy);
  });
});
