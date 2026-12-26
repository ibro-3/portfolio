# Web Interface Guidelines Review

Reviewed 2026-12-26 against `web-design-guidelines/references/command.md` and axe-core on the full rendered `App`. Searched `src/**/*.{ts,tsx,css}` plus `index.html`; findings use the skill's `file:line` format.

## src/App.tsx

✓ pass — skip link targets `#main`, single `h1`, landmarks header/main/footer, full-page axe run clean (59 tests passing)

## src/components/Header.tsx

✓ pass — menu is a real `<button>` with `aria-label="Menu"` + `aria-expanded`
✓ pass — nav links are real `<a href>`, mobile menu closes on navigation and on Escape with focus returned to the toggle
✓ pass — `aria-current="location"` follows the active case-study section via `useCurrentSection`

## src/components/Hero.tsx

✓ pass — hero `<img>` has explicit width/height, `srcSet`, `sizes` and `fetchPriority="high"`
✓ pass — one primary action (`#hire`) and one secondary link (`#work-nowpill`)

## src/components/Approach.tsx

✓ pass — tool icon row is a single `role="img"` container with an `aria-label` and decorative `<img>` children (axe: no `aria-allowed-role` or `listitem` violations)
✓ pass — `word-highlight` moment still renders full ink under reduced motion

## src/components/CaseStudySection.tsx / CaseStudyVisual.tsx

✓ pass — each case study is a `<section>` labelled by its `h2`; decisions use `h3` under that `h2`; stack line is plain text on the wrap edge
✓ pass — every `<img>` has explicit dimensions and descriptive `alt`; CSS/role="img" diagrams carry `aria-label` with verified architecture facts

## src/components/ProjectGrid.tsx

✓ pass — compact "Recent Work" list uses `<ul role="list">`, real `<time dateTime>` recency, unique accessible link names announcing new tabs, and real full-colour tool icons with `alt`

## src/components/ContactForm.tsx

✓ pass — every control labelled (`htmlFor`), correct `type`/`inputMode`/`autoComplete`
✓ pass — inline errors with fix instructions, focus moves to first invalid field
✓ pass — status announced via `aria-live="polite"`; inputs uncontrolled (cheap per keystroke)

## src/components/Footer.tsx

✓ pass — footer navs labelled per column; external links real `<a>` with `rel="noreferrer"`; no redundant CTA loop

## src/styles/base.css

✓ pass — `:focus-visible` ring, `scroll-margin-top`, `prefers-reduced-motion` block, `touch-action: manipulation`, safe-area padding

## src/styles/components.css

✓ pass — no `transition: all`, no `outline: none`, light focus ring on inverted surfaces, tabular numbers on counts/dates, no `line-clamp` on `.card__desc`, no `content-visibility` on `.card`

## index.html

✓ pass — viewport allows zoom, `theme-color`, `preconnect` for font origins, `display=swap`, updated title/description and social tags

## Anti-pattern sweep (production code only)

- `transition: all` — none
- `outline: none` — none
- `user-scalable=no` / `maximum-scale` — none
- `autoFocus` — none
- `<div onClick>` / span click handlers — none
- `<img>` without width/height — none
- `...` in copy — none (spread syntax only); loading/status copy ends with `…`

## Known waivers

- None. The contact address in `src/lib/contact.ts` is the owner's real inbox (the form composes a `mailto:`; copy says nothing is sent from the page). Taste-skill waivers remain only for `#hire` (no decorative visual) and `h2#about-h` ("Approach" not in the kit's gloss vocabulary).
