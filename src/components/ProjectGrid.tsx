import { useEffect, useMemo, useState } from "react";
import { CATEGORY_FILTERS, filterProjects, type Category, type Project } from "../data/projects";
import { formatNumber } from "../lib/format";
import { useQueryParam } from "../lib/useQueryParam";
import { ProjectCard } from "./ProjectCard";

export const MAX_VISIBLE_PROJECTS = 10;
/** Two cards share a tablet row, so the index keeps four full rows there. */
export const TABLET_MAX_VISIBLE_PROJECTS = 8;
/** A phone column holds one card per row, so the index keeps half of them and links the rest. */
export const PHONE_MAX_VISIBLE_PROJECTS = 4;

export function visibleLimit(isPhone: boolean, isTablet = false): number {
  if (isPhone) return PHONE_MAX_VISIBLE_PROJECTS;
  return isTablet ? TABLET_MAX_VISIBLE_PROJECTS : MAX_VISIBLE_PROJECTS;
}

const PHONE_QUERY = "(max-width: 640px)";
const TABLET_QUERY = "(max-width: 1024px)";
/** A short screen cannot hold ten cards in two screens either. */
const SHORT_QUERY = "(max-height: 880px)";

function useVisibleLimit(): number {
  const read = () => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return MAX_VISIBLE_PROJECTS;
    }
    const matches = (q: string) => window.matchMedia(q).matches;
    return visibleLimit(matches(PHONE_QUERY), matches(TABLET_QUERY) || matches(SHORT_QUERY));
  };
  const [limit, setLimit] = useState(read);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const lists = [PHONE_QUERY, TABLET_QUERY, SHORT_QUERY].map((q) => window.matchMedia(q));
    const onChange = () => setLimit(read());
    for (const list of lists) list.addEventListener("change", onChange);
    return () => {
      for (const list of lists) list.removeEventListener("change", onChange);
    };
  }, []);

  return limit;
}

function isCategory(value: string): value is Category {
  return CATEGORY_FILTERS.some((c) => c.id === value);
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [categoryParam, setCategoryParam] = useQueryParam("category", "all");
  const [query, setQuery] = useQueryParam("q", "");
  const category: Category | "all" = isCategory(categoryParam) ? categoryParam : "all";

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of projects) map.set(p.category, (map.get(p.category) ?? 0) + 1);
    return map;
  }, [projects]);

  const sorted = useMemo(
    () => [...projects].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [projects],
  );

  const filtered = useMemo(
    () => filterProjects(sorted, { category, query }),
    [sorted, category, query],
  );

  const limit = useVisibleLimit();
  const visible = filtered.slice(0, limit);
  const hiddenCount = filtered.length - visible.length;
  const shotProject = projects.find((p) => p.screenshot);

  const clearFilters = () => {
    setCategoryParam("all");
    setQuery("");
  };

  return (
    <section className="section" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div>
            <h2 id="projects-h">Projects</h2>
            <p className="t-lead">Every public repository, synced from GitHub weekly.</p>
          </div>
          {shotProject?.screenshot ? (
            <figure className="frame frame--phone">
              <img
                src={shotProject.screenshot.src}
                width={shotProject.screenshot.width}
                height={shotProject.screenshot.height}
                alt={shotProject.screenshot.alt}
                loading="lazy"
              />
            </figure>
          ) : null}
        </div>

        <div className="filters">
          <div className="filters__buttons" role="group" aria-label="Filter projects by category">
            {CATEGORY_FILTERS.map((c) => {
              const count = c.id === "all" ? projects.length : (counts.get(c.id) ?? 0);
              const active = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  className={active ? "chip is-active" : "chip"}
                  aria-pressed={active}
                  onClick={() => setCategoryParam(c.id)}
                >
                  {c.label} <span className="chip__count">{formatNumber(count)}</span>
                </button>
              );
            })}
          </div>
          <div className="filters__search">
            <label htmlFor="project-search">Search Projects</label>
            <input
              id="project-search"
              name="q"
              type="search"
              value={query}
              placeholder="Search by name, stack or keyword…"
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <p className="results-count" role="status" aria-live="polite">
          {formatNumber(filtered.length)} {filtered.length === 1 ? "project" : "projects"}
        </p>

        {hiddenCount > 0 ? (
          <p className="index-note">
            Showing {formatNumber(visible.length)} of {formatNumber(filtered.length)}.{" "}
            <a className="link" href="https://github.com/ibro-3" target="_blank" rel="noreferrer">
              See all {formatNumber(filtered.length)} repositories on GitHub
            </a>
          </p>
        ) : null}

        {visible.length > 0 ? (
          <ul className="project-grid" role="list">
            {visible.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} showScreenshot={project.id !== shotProject?.id} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <h3>No Projects Match</h3>
            <p>Try a different category or search term.</p>
            <button type="button" className="btn btn--primary" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
