import { describe, expect, it } from "vitest";
import { CASE_STUDIES, getCaseStudy, STANDALONE_PROJECTS } from "./caseStudies";
import type { Category } from "./projects";

const CATEGORIES: Category[] = ["flutter", "react-web", "python-ml", "rust-desktop", "go"];

describe("case studies", () => {
  it("covers exactly the five curated GitHub projects", () => {
    expect(Object.keys(CASE_STUDIES).sort()).toEqual(
      ["nowpill", "mailin", "ytdlp", "ydj2", "wishare"].sort(),
    );
  });

  it("gives every study a problem, 2 to 4 decisions, a result and a stack", () => {
    for (const [id, study] of Object.entries(CASE_STUDIES)) {
      expect(study.id, id).toBe(id);
      expect(study.problem.trim().length, id).toBeGreaterThan(0);
      expect(study.decisions.length, id).toBeGreaterThanOrEqual(2);
      expect(study.decisions.length, id).toBeLessThanOrEqual(4);
      for (const decision of study.decisions) {
        expect(decision.title.trim().length, id).toBeGreaterThan(0);
        expect(decision.detail.trim().length, id).toBeGreaterThan(0);
      }
      expect(study.result.trim().length, id).toBeGreaterThan(0);
      expect(study.stack.length, id).toBeGreaterThan(0);
    }
  });

  it("returns undefined for an unknown id", () => {
    expect(getCaseStudy("unknown")).toBeUndefined();
  });

  it("keeps standalone projects well formed until owner facts arrive", () => {
    expect(Array.isArray(STANDALONE_PROJECTS)).toBe(true);
    for (const project of STANDALONE_PROJECTS) {
      expect(CATEGORIES, project.id).toContain(project.category);
      expect(project.description.length, project.id).toBeGreaterThan(0);
      expect(project.description.length, project.id).toBeLessThanOrEqual(160);
      expect(project.url === null || project.url.startsWith("https://"), project.id).toBe(true);
    }
  });
});
