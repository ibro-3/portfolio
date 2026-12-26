import { useEffect, useRef, useState } from "react";
import { useCurrentSection } from "../lib/useCurrentSection";

const LINKS = [
  { href: "#work-nowpill", id: "work-nowpill", label: "NowPill" },
  { href: "#work-mailin", id: "work-mailin", label: "Mailin" },
  { href: "#work-yellow-djibouti", id: "work-yellow-djibouti", label: "Yellow Djibouti" },
  { href: "#projects", id: "projects", label: "Recent Work" },
  { href: "#about", id: "about", label: "Approach" },
];

const GITHUB = { href: "https://github.com/ibro-3", label: "GitHub" };

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const current = useCurrentSection(LINKS.map((link) => link.id));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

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
            <a
              key={link.href}
              href={link.href}
              aria-current={current === link.id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href={GITHUB.href}>{GITHUB.label}</a>
        </nav>
        <a className="btn btn--primary nav__cta" href="#hire" onClick={() => setOpen(false)}>
          Contact Me
        </a>
        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-label={open ? "Close Menu" : "Menu"}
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
