import curatedJson from "./curated.json";
import generatedJson from "./repos.generated.json";

/**
 * Category is curated editorial data, not the API's primary language:
 * e.g. musicpl's primary language is HTML but it is a Flutter app.
 * Private repos (ydj, student-depression-regression) are excluded by the
 * sync script and deliberately have no curated entries here.
 */
export type Category = "flutter" | "react-web" | "python-ml" | "rust-desktop" | "go";

export interface Screenshot {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: Category;
  tags: string[];
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  url: string | null;
  homepageUrl: string | null;
  featured: boolean;
  badge?: string;
  screenshot?: Screenshot;
}

export interface CuratedEntry {
  title: string;
  description: string;
  category: Category;
  tags: string[];
  featured?: boolean;
  badge?: string;
  homepageUrl?: string;
  screenshot?: Screenshot;
}

/** Single editorial source of truth. Edited by hand; never generated. */
export const CURATED: Record<string, CuratedEntry> = curatedJson as unknown as Record<
  string,
  CuratedEntry
>;

/** Projects shown in the large flagship sections, in display order. */
export const FLAGSHIP_IDS = ["material3-github-profile", "nowpill", "ydj2"];

/** Committed output of scripts/sync-repos.mjs. */
export const PROJECTS: Project[] = generatedJson as Project[];

export const CATEGORY_FILTERS: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "flutter", label: "Flutter" },
  { id: "react-web", label: "React" },
  { id: "python-ml", label: "Python" },
  { id: "rust-desktop", label: "Rust" },
  { id: "go", label: "Go" },
];

export function filterProjects(
  projects: readonly Project[],
  f: { category: Category | "all"; query: string },
): Project[] {
  const q = f.query.trim().toLowerCase();
  return projects.filter((p) => {
    if (f.category !== "all" && p.category !== f.category) return false;
    if (!q) return true;
    const haystack = [p.title, p.description, p.id, ...p.tags].join(" ").toLowerCase();
    return haystack.includes(q);
  });
}
