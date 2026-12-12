import type { Project } from "../data/projects";
import { formatDate } from "../lib/format";

const CATEGORY_LABELS: Record<Project["category"], string> = {
  flutter: "Flutter",
  "react-web": "React & Web",
  "python-ml": "Python & ML",
  "rust-desktop": "Rust & Desktop",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      {project.screenshot ? (
        <figure
          className={
            project.screenshot.height > project.screenshot.width
              ? "card__shot card__shot--contain"
              : "card__shot"
          }
        >
          <img
            src={project.screenshot.src}
            srcSet={project.screenshot.srcSet}
            sizes={project.screenshot.sizes ?? "(max-width: 820px) 342px, 576px"}
            width={project.screenshot.width}
            height={project.screenshot.height}
            alt={project.screenshot.alt}
            loading="lazy"
          />
        </figure>
      ) : (
        <div className="card__panel" aria-hidden="true">
          <span className="card__panel-lang">{project.language ?? CATEGORY_LABELS[project.category]}</span>
        </div>
      )}
      <div className="card__body">
        <div className="card__meta-top">
          <span className="card__category">{CATEGORY_LABELS[project.category]}</span>
          {project.badge ? <span className="card__badge">{project.badge}</span> : null}
        </div>
        <h3 className="card__title">{project.title}</h3>
        <p className="card__desc">{project.description}</p>
        <ul className="card__tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="card__footer">
          <p className="card__meta">
            {project.language ? <span>{project.language} · </span> : null}
            <span>
              Updated <time dateTime={project.updatedAt}>{formatDate(project.updatedAt)}</time>
            </span>
            {project.stars > 0 ? (
              <span className="card__stars">
                {" · "}
                <span aria-hidden="true">★ </span>
                {project.stars} {project.stars === 1 ? "star" : "stars"}
              </span>
            ) : null}
          </p>
          <p className="card__links">
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`View Repository for ${project.title} (opens in a new tab)`}
            >
              View Repository
            </a>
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
        </div>
      </div>
    </article>
  );
}
