import type { CaseStudy } from "../data/caseStudies";
import type { Project } from "../data/projects";
import { CaseStudyVisual } from "./CaseStudyVisual";

export function CaseStudySection({
  project,
  study,
  id,
  variant,
  alt = false,
}: {
  project: Project;
  study: CaseStudy;
  id: string;
  variant: "deep" | "compact";
  alt?: boolean;
}) {
  const headingId = `${id}-h`;
  return (
    <section
      className={`section case-study case-study--${variant}${alt ? " section--alt" : ""}`}
      id={id}
      aria-labelledby={headingId}
    >
      <div className="wrap">
        <div className="case-study__intro split split--top">
          <div>
            <h2 id={headingId}>{project.title}</h2>
            <p className="t-lead case-study__problem">{study.problem}</p>
            <p className="link-row">
              <a
                className="link"
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`See the ${project.title} Repository (opens in a new tab)`}
              >
                View Repository
              </a>
              {project.homepageUrl ? (
                <>
                  {" "}
                  <span aria-hidden="true" className="link-sep">
                    ·
                  </span>{" "}
                  <a
                    className="link"
                    href={project.homepageUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open the ${project.title} demo (opens in a new tab)`}
                  >
                    Open the Demo
                  </a>
                </>
              ) : null}
            </p>
          </div>
          <CaseStudyVisual project={project} study={study} variant={variant} />
        </div>

        {study.decisions.length > 0 ? (
          <ul className="case-study__decisions feature-grid">
            {study.decisions.map((decision) => (
              <li key={decision.title}>
                <h3>{decision.title}</h3>
                <p>{decision.detail}</p>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="case-study__outcome">
          {study.result ? <p className="t-lead case-study__result">{study.result}</p> : null}
          {study.status ? <p className="case-study__status">{study.status}</p> : null}
          <ul className="card__tags" aria-label="Stack">
            {study.stack.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
