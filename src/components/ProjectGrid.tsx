import type { Project } from "../data/projects";
import { formatDate } from "../lib/format";

/** Compact archive of active work outside the case studies, ranked by synced recency. */
const RECENT_IDS = ["amux", "material3-github-profile", "snarf"];
const ICONS: Record<string, { src: string; alt: string }> = {
  amux: { src: "./icons/go.svg", alt: "Go" },
  "material3-github-profile": { src: "./icons/react.svg", alt: "React" },
  snarf: { src: "./icons/flutter.svg", alt: "Flutter" },
};
const PROFILE_SHOT_SRCSET = "./img/m3-projects-tall-720.jpg 720w, ./img/m3-projects.png 1440w";
const PROFILE_SHOT_SIZES =
  "(max-width: 640px) calc(100vw - 32px), (max-width: 820px) calc(100vw - 128px), 1152px";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const recent = projects
    .filter((p) => RECENT_IDS.includes(p.id))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const shot = projects.find((p) => p.id === "material3-github-profile")?.screenshot;

  return (
    <section className="section" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div>
            <h2 id="projects-h">Recent Work</h2>
            <p className="t-lead">
              Actively maintained repositories outside the case studies, synced from GitHub.
            </p>
          </div>
          {shot ? (
            <figure className="frame frame--wide">
              <img
                src={shot.src}
                srcSet={PROFILE_SHOT_SRCSET}
                sizes={PROFILE_SHOT_SIZES}
                width={shot.width}
                height={shot.height}
                alt={shot.alt}
                loading="lazy"
              />
            </figure>
          ) : null}
        </div>

        <ul className="recent-list" role="list">
          {recent.map((project) => (
            <li key={project.id} className="recent-item">
              <div>
                <p className="card__meta">
                  {project.language ? <span>{project.language}</span> : null}
                  <span>
                    {" · "}Updated{" "}
                    <time dateTime={project.updatedAt}>{formatDate(project.updatedAt)}</time>
                  </span>
                </p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <p className="card__links">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View Repository for ${project.title} (opens in a new tab)`}
                  >
                    View Repository
                  </a>
                ) : null}
                {project.homepageUrl ? (
                  <a
                    href={project.homepageUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Live Demo for ${project.title} (opens in a new tab)`}
                  >
                    Live Demo
                  </a>
                ) : null}
              </p>
              {ICONS[project.id] ? (
                <img
                  className="recent-item__icon"
                  src={ICONS[project.id].src}
                  width={64}
                  height={64}
                  alt={ICONS[project.id].alt}
                  loading="lazy"
                />
              ) : null}
            </li>
          ))}
        </ul>

        <p className="index-note">
          <a
            className="link"
            href="https://github.com/ibro-3"
            target="_blank"
            rel="noreferrer"
            aria-label={`See all ${projects.length} repositories on GitHub (opens in a new tab)`}
          >
            See all {projects.length} repositories on GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
