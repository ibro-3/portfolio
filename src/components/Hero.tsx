import { formatNumber } from "../lib/format";

export function Hero({ repoCount }: { repoCount: number }) {
  return (
    <section className="hero" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero__grid hero-text">
          <div className="hero__text">
            <h1 id="hero-h">Software engineer for hire</h1>
            <p className="hero__lead">
              I’m Ibrahim. I build Flutter apps, React interfaces and Django services, from a LAN
              file-sharing app to a full-stack CRM. {formatNumber(repoCount)} public repositories are
              on GitHub.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="#hire">
                Contact Me
              </a>
              <a className="btn btn--secondary" href="#work">
                See the Work
              </a>
            </div>
          </div>
          <div className="hero__window hero__media">
            <img
              src="./img/m3-editor.png"
              srcSet="./img/m3-editor-720.jpg 720w, ./img/m3-editor.png 1440w"
              sizes="(max-width: 820px) 342px, 588px"
              width={1440}
              height={788}
              alt="The Expressive Profile editor with a live GitHub profile preview"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
