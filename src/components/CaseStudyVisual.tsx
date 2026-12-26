import type { CaseStudy } from "../data/caseStudies";
import type { Project } from "../data/projects";

/** Verified architecture facts for projects whose repository has no screenshot. */
const ARCHITECTURE: Record<string, { core: string; lanes: string[] }> = {
  mailin: {
    core: "One Rust core",
    lanes: [
      "GTK 4 / libadwaita on Linux",
      "WinUI 3 on Windows",
      "SQLite cache and OS keyring",
    ],
  },
  ytdlp: {
    core: "Bundled yt-dlp and ffmpeg",
    lanes: [
      "Android: Material 3",
      "macOS: Cupertino",
      "Windows: Fluent UI",
      "Linux: GTK4 / Adwaita",
    ],
  },
};

export function CaseStudyVisual({
  project,
  study,
  variant,
}: {
  project: Project;
  study: CaseStudy;
  variant: "deep" | "compact";
}) {
  if (project.id === "nowpill" && variant === "deep") {
    return (
      <div className="phone-row">
        <figure className="frame frame--phone">
          <img
            src="./img/nowpill-store-habits.png"
            srcSet="./img/nowpill-store-habits-540.jpg 540w, ./img/nowpill-store-habits.png 1080w"
            sizes="(max-width: 640px) calc((100vw - 48px) / 2), 260px"
            width={1080}
            height={2160}
            alt="NowPill habits screen with a progress ring and daily habit rows"
            loading="lazy"
          />
        </figure>
        <figure className="frame frame--phone">
          <img
            src="./img/nowpill-store-today.png"
            sizes="(max-width: 640px) calc((100vw - 48px) / 2), 260px"
            width={1080}
            height={2160}
            alt="NowPill today screen with tasks and habits"
            loading="lazy"
          />
        </figure>
      </div>
    );
  }

  if (project.id === "wishare" && project.screenshot) {
    return (
      <div className="visual-pair">
        <figure className="frame frame--wide frame--contain">
          <img
            src={project.screenshot.src}
            width={project.screenshot.width}
            height={project.screenshot.height}
            alt={project.screenshot.alt}
            loading="lazy"
          />
        </figure>
        <figure className="frame frame--wide">
          <img
            src="./img/wishare-security.svg"
            width={600}
            height={400}
            alt="Wishare pairing and transfer flow from QR pairing through SRP-6a PAKE to direct HTTPS"
            loading="lazy"
          />
        </figure>
      </div>
    );
  }

  if (project.screenshot) {
    const portrait = project.screenshot.height > project.screenshot.width;
    return (
      <figure
        className={variant === "deep" && !portrait ? "frame frame--wide" : "frame frame--phone"}
      >
        <img
          src={project.screenshot.src}
          srcSet={project.screenshot.srcSet}
          sizes={project.screenshot.sizes}
          width={project.screenshot.width}
          height={project.screenshot.height}
          alt={project.screenshot.alt}
          loading="lazy"
        />
      </figure>
    );
  }

  const diagram = ARCHITECTURE[project.id];
  if (diagram) {
    return (
      <figure
        className="frame frame--panel diagram"
        role="img"
        aria-label={`Architecture: ${study.stack.join(", ")}`}
      >
        <span className="diagram__core">{diagram.core}</span>
        <ul className="diagram__lanes">
          {diagram.lanes.map((lane) => (
            <li key={lane}>{lane}</li>
          ))}
        </ul>
      </figure>
    );
  }

  return (
    <figure
      className="frame frame--panel"
      role="img"
      aria-label={`Stack: ${study.stack.join(", ")}`}
    >
      <span className="card__panel-lang">{study.stack.join(" · ")}</span>
    </figure>
  );
}
