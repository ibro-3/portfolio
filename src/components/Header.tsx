import { useState } from "react";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#mobile", label: "Apps" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "Approach" },
  { href: "https://github.com/ibro-3", label: "GitHub" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header nav" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="wrap header__bar">
        <a className="nav__logo" href="#top" aria-label="Ibrahim — back to top">
          <span className="mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          Ibrahim
        </a>
        <nav id="main-nav" className={open ? "nav__links is-open" : "nav__links"} aria-label="Main">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="btn btn--primary nav__cta" href="#hire" onClick={() => setOpen(false)}>
            Contact Me
          </a>
        </nav>
        <button
          className="nav__toggle"
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
