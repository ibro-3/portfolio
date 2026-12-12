import { useMemo } from "react";
import { CATEGORY_FILTERS, filterProjects, type Category, type Project } from "../data/projects";
import { formatNumber } from "../lib/format";
import { useQueryParam } from "../lib/useQueryParam";
import { ProjectCard } from "./ProjectCard";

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

  const filtered = useMemo(
    () => filterProjects(projects, { category, query }),
    [projects, category, query],
  );

  const clearFilters = () => {
    setCategoryParam("all");
    setQuery("");
  };

  return (
    <section className="section" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="projects-h">GitHub Repository Index</h2>
          <p className="t-lead">Every public repository, synced from GitHub weekly.</p>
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

        {filtered.length > 0 ? (
          <ul className="project-grid" role="list">
            {filtered.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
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
