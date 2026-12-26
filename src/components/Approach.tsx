import { useEffect } from "react";
import { PROFILE } from "../data/profile";

const TOOLS = [
  { src: "./icons/react.svg", alt: "React" },
  { src: "./icons/django.svg", alt: "Django" },
  { src: "./icons/docker.svg", alt: "Docker" },
  { src: "./icons/github.svg", alt: "GitHub" },
  { src: "./icons/vitest.svg", alt: "Vitest" },
  { src: "./icons/storybook.svg", alt: "Storybook" },
];

type MomentsLoader = { mountAll: (root: ParentNode) => Promise<unknown> };

export function Approach() {
  // Mount the kit's word-highlight moment (public/moments/) after commit.
  // The loader is idempotent; it also auto-mounts on import.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const loader = (await import(
        new URL("./moments/moments.js", document.baseURI).href
      )) as MomentsLoader;
      if (!cancelled) await loader.mountAll(document);
    })().catch(() => {
      /* moment failed: the statement still shows in full ink (kit CSS rule) */
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="section statement" id="about" data-moment="word-highlight" aria-labelledby="about-h">
      <div className="wrap">
        <h2 className="t-label" id="about-h">Approach</h2>
        <p className="about__bio t-lead">
          I work across Flutter, Rust and React, shipping local and offline software with tests at
          every layer.
          {PROFILE.availability ? ` ${PROFILE.availability}.` : ""}
          {PROFILE.resumeUrl ? (
            <>
              {" "}
              <a className="link" href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
                View Résumé (opens in a new tab)
              </a>
            </>
          ) : null}
        </p>
        <p className="statement__text mo-wh__text">
          Small releases, tested at every layer: a Flutter app and its Dart core, a Rust core for
          Linux and Windows, a Next.js directory - <strong>verified by tests and CI</strong>.
        </p>
        <div
          className="statement__icons"
          role="img"
          aria-label={`Tools I use: ${TOOLS.map((t) => t.alt).join(", ")}`}
        >
          {TOOLS.map((tool) => (
            <img
              key={tool.alt}
              src={tool.src}
              width="44"
              height="44"
              alt=""
              aria-hidden="true"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
