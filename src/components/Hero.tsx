import { PROFILE } from "../data/profile";

export function Hero() {
  return (
    <section className="hero" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero__grid hero-text">
          <div className="hero__text">
            <h1 id="hero-h">{PROFILE.name}: Flutter, Rust and React engineer</h1>
            <p className="hero__lead">
              I build offline Flutter apps, native Rust desktop software and Next.js services.
              NowPill v0.70.0, Yellow Djibouti's 155 static pages and Mailin's shared Rust core show
              the work.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="#hire">
                Contact Me
              </a>
              <a className="link" href="#work-nowpill">
                See the Work
              </a>
            </div>
          </div>
          <div className="hero__window hero__media">
            <div className="phone-row">
              <figure className="frame frame--phone">
                <img
                  src="./img/nowpill-store-habits.png"
                  srcSet="./img/nowpill-store-habits-540.jpg 540w, ./img/nowpill-store-habits.png 1080w"
                  sizes="(max-width: 640px) calc((100vw - 48px) / 2), 260px"
                  width={1080}
                  height={2160}
                  alt="NowPill habits screen with a progress ring and daily habit rows"
                  fetchPriority="high"
                />
              </figure>
              <figure className="frame frame--phone">
                <img
                  src="./img/nowpill-store-today.png"
                  sizes="(max-width: 640px) calc((100vw - 48px) / 2), 260px"
                  width={1080}
                  height={2160}
                  alt="NowPill today screen with tasks and habits"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
