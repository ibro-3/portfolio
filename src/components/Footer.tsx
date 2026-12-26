import { PROFILE } from "../data/profile";
import { CONTACT_EMAIL } from "../lib/contact";

const COLUMNS: { heading: string; links: { href: string; label: string; external?: boolean }[] }[] = [
  {
    heading: "Work",
    links: [
      { href: "#work-nowpill", label: "NowPill" },
      { href: "#work-mailin", label: "Mailin" },
      { href: "#work-yellow-djibouti", label: "Yellow Djibouti" },
      { href: "#projects", label: "Recent Work" },
    ],
  },
  {
    heading: "GitHub",
    links: [
      { href: "https://github.com/ibro-3", label: "GitHub Profile", external: true },
      {
        href: "https://ibro-3.github.io/material3-github-profile/",
        label: "Profile Generator",
        external: true,
      },
    ],
  },
  {
    heading: "Contact",
    links: [{ href: "#hire", label: "Send a Message" }],
  },
  {
    heading: "Elsewhere",
    links: [
      { href: "https://linkedin.com/in/ibro-3", label: "LinkedIn", external: true },
      { href: "https://x.com/ibro_3", label: "X", external: true },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="footer__call">
          <h2 id="close-h">Contact Ibrahim</h2>
          <p className="t-lead">
            Write to{" "}
            <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>{" "}
            about a role or a project.
          </p>
          {PROFILE.resumeUrl ? (
            <p>
              <a
                className="link"
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                View Résumé (opens in a new tab)
              </a>
            </p>
          ) : null}
        </div>
        <div className="footer__end">
          <div className="footer__grid">
            <a className="nav__logo nav__logo--light" href="#top" aria-label="Ibrahim — back to top">
              <span className="mark" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              Ibrahim
            </a>
            {COLUMNS.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h3>{col.heading}</h3>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="footer__legal">
            <span>© {year} Ibrahim (ibro-3)</span>
            <span>Product names and logos are trademarks of their owners.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
