import type { Project } from "../data/projects";

const GENERATOR_FEATURES = [
  { title: "GitHub Profile Blocks", text: "Edit by click and drag, and hide any block." },
  { title: "GitHub Palette Styles", text: "Five palettes from one colour or an image." },
  { title: "GitHub Avatar Shapes", text: "Eight Material 3 shapes for cards and icons." },
  { title: "GitHub Activity Cards", text: "Stats refresh every hour by a GitHub Action." },
];

const GENERATOR_FALLBACK = {
  description:
    "Expressive Profile builds GitHub profile READMEs from blocks: header, projects, activity and streaks. Pick a palette and shapes, then install it into a repository.",
  url: "https://github.com/ibro-3/material3-github-profile",
  tags: ["React", "Material 3", "GitHub API"],
};

const DIRECTORY_FEATURES = [
  { title: "135 Yellow Djibouti Business Pages", text: "Every listed business gets its own page, generated at build time." },
  { title: "Yellow Djibouti Services Search and Filters", text: "Keyword and category filtering over the full directory, as you type." },
  { title: "155 Static Directory Pages", text: "The whole directory ships as static pages behind one fast build." },
  { title: "French Services Directory Interface", text: "The directory keeps its French interface and local business data." },
];

const DIRECTORY_FALLBACK = {
  description:
    "Yellow Djibouti lists companies and services in Djibouti with search, category tiles and a page per business, rebuilt in Next.js and TypeScript.",
  url: "https://github.com/ibro-3/ydj2",
  homepageUrl: "https://ydj2.vercel.app",
  tags: ["Next.js", "TypeScript", "Directory"],
};

const NOWPILL_FALLBACK = {
  description:
    "NowPill keeps habits, tasks and notes on the device. Streaks, freeze tokens and heatmaps work without an account.",
  url: "https://github.com/ibro-3/nowpill",
  tags: ["Flutter", "Dart", "Material 3"],
};

/** Labelled stack panel used when a featured project has no screenshot. */
function StackPanel({ tags }: { tags: string[] }) {
  return (
    <figure className="frame frame--panel" role="img" aria-label={`Stack: ${tags.join(", ")}`}>
      <span className="card__panel-lang">{tags.join(" · ")}</span>
    </figure>
  );
}

export function FeaturedWork({ projects }: { projects: Project[] }) {
  const generator = projects.find((p) => p.id === "material3-github-profile");
  const nowpill = projects.find((p) => p.id === "nowpill");
  const directory = projects.find((p) => p.id === "ydj2");

  return (
    <>
      <section className="section" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <div className="split">
            <h2 id="work-h" className="split__title">
              Expressive Profile
            </h2>
            <div>
              <p className="t-lead">{generator?.description ?? GENERATOR_FALLBACK.description}</p>
              {generator?.homepageUrl ? (
                <p>
                  <a
                    className="link"
                    href={generator.homepageUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open the Generator (opens in a new tab)"
                  >
                    Open the Generator
                  </a>
                </p>
              ) : (
                <p>
                  <a
                    className="link"
                    href={generator?.url ?? GENERATOR_FALLBACK.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="See the Expressive Profile Repository (opens in a new tab)"
                  >
                    See the Repository
                  </a>
                </p>
              )}
            </div>
          </div>
          {generator?.screenshot ? (
            <figure className="frame frame--wide">
              <img
                src={generator.screenshot.src}
                srcSet={generator.screenshot.srcSet}
                sizes={generator.screenshot.sizes}
                width={generator.screenshot.width}
                height={generator.screenshot.height}
                alt={generator.screenshot.alt}
                loading="lazy"
              />
            </figure>
          ) : (
            <StackPanel tags={generator?.tags ?? GENERATOR_FALLBACK.tags} />
          )}
          <ul className="feature-grid">
            {GENERATOR_FEATURES.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt" id="mobile" aria-labelledby="mobile-h">
        <div className="wrap split split--top">
          <div>
            <h2 id="mobile-h">NowPill</h2>
            <p className="t-lead">{nowpill?.description ?? NOWPILL_FALLBACK.description}</p>
            <p>
              <a
                className="link"
                href={nowpill?.url ?? NOWPILL_FALLBACK.url}
                target="_blank"
                rel="noreferrer"
                aria-label="See the NowPill Repository (opens in a new tab)"
              >
                See the Repository
              </a>
            </p>
          </div>
          {nowpill?.screenshot ? (
            <div className="phone-row">
              <figure className="frame frame--phone">
                <img
                  src={nowpill.screenshot.src}
                  srcSet={nowpill.screenshot.srcSet}
                  sizes={nowpill.screenshot.sizes}
                  width={nowpill.screenshot.width}
                  height={nowpill.screenshot.height}
                  alt={nowpill.screenshot.alt}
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
          ) : (
            <StackPanel tags={nowpill?.tags ?? NOWPILL_FALLBACK.tags} />
          )}
        </div>
      </section>

      <section className="section" id="directory" aria-labelledby="directory-h">
        <div className="wrap">
          <div className="split split--top">
            <div>
              <h2 id="directory-h">Yellow Djibouti</h2>
              <p className="t-lead">{directory?.description ?? DIRECTORY_FALLBACK.description}</p>
              <p className="link-row">
                <a
                  className="link"
                  href={directory?.homepageUrl ?? DIRECTORY_FALLBACK.homepageUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open the Yellow Djibouti directory (opens in a new tab)"
                >
                  Open the Directory
                </a>{" "}
                <span aria-hidden="true" className="link-sep">
                  ·
                </span>{" "}
                <a
                  className="link"
                  href={directory?.url ?? DIRECTORY_FALLBACK.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="See the Yellow Djibouti Repository (opens in a new tab)"
                >
                  View Repository
                </a>
              </p>
            </div>
            {directory?.screenshot ? (
              <figure className="frame frame--wide">
                <img
                  src={directory.screenshot.src}
                  srcSet={directory.screenshot.srcSet}
                  sizes={directory.screenshot.sizes}
                  width={directory.screenshot.width}
                  height={directory.screenshot.height}
                  alt={directory.screenshot.alt}
                  loading="lazy"
                />
              </figure>
            ) : (
              <StackPanel tags={directory?.tags ?? DIRECTORY_FALLBACK.tags} />
            )}
          </div>
          <ul className="feature-grid">
            {DIRECTORY_FEATURES.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
