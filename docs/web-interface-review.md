# Web Interface Guidelines Review

Reviewed 2026-12-05 against `web-design-guidelines/references/command.md`
(pinned snapshot in the skill). Searched `src/**/*.{ts,tsx,css}` plus
`index.html`; findings below use the skill's `file:line` format.

## src/App.tsx

✓ pass — skip link targets `#main`, single `h1`, landmarks header/main/footer

## src/components/Header.tsx

✓ pass — menu is a real `<button>` with `aria-label="Menu"` + `aria-expanded`
✓ pass — nav links are real `<a href>`, mobile menu closes on navigation

## src/components/Hero.tsx

✓ pass — hero `<img>` has explicit width/height (1440×788) and `fetchPriority="high"`

## src/components/FeaturedWork.tsx

✓ pass — below-fold images `loading="lazy"` with explicit dimensions

## src/components/ProjectCard.tsx

✓ pass — screenshot-less projects render a stack panel (`aria-hidden`), never a broken `<img>`
✓ pass — star count is ternary-rendered; no stray “0” for 0-star repos

## src/components/ProjectGrid.tsx

✓ pass — filters are `<button aria-pressed>`, state mirrored to `?category=`/`?q=`
✓ pass — result count in `role="status"` live region; empty state has “Clear Filters” action
✓ pass — search input labelled, `autocomplete="off"`, `spellCheck={false}`

## src/components/ContactForm.tsx

✓ pass — every control labelled (`htmlFor`), correct `type`/`inputMode`/`autoComplete`
✓ pass — inline errors with fix instructions, focus moves to first invalid field
✓ pass — status announced via `aria-live="polite"`; inputs uncontrolled (cheap per keystroke)

## src/components/Footer.tsx

✓ pass — footer navs labelled per column; external links real `<a>` with `rel="noreferrer"`

## src/styles/base.css

src/styles/base.css:1 - ✓ pass for `:focus-visible` ring, `scroll-margin-top`,
`prefers-reduced-motion` block, `touch-action: manipulation`, safe-area padding

## src/styles/components.css

✓ pass — no `transition: all` (explicit properties only), no `outline: none`,
tabular numbers on counts/dates, `content-visibility: auto` on cards,
long text clamped (`line-clamp`) with `min-width: 0` on card body

## index.html

index.html:1 - viewport allows zoom (no `user-scalable=no`), `theme-color`
matches `--p-bg` (`#f7f9f8`), `preconnect` for font origins, `display=swap`

## Anti-pattern sweep (grep, production code only)

- `transition: all` — none
- `outline: none` — none
- `user-scalable=no` / `maximum-scale` — none
- `autoFocus` — none
- `<div onClick>` / span click handlers — none (all onClick on `<a>`/`<button>`)
- `<img>` without width/height — none (4 images, all dimensioned; 1 eager, 3 lazy)
- `...` in copy — none (spread syntax only); loading/status copy ends with `…`

## Known waivers

- None. The contact address in `src/lib/contact.ts` is the owner's real
  inbox (the form composes a mailto:; copy says nothing is sent from the
  page). The Yellow Djibouti flagship section (`#directory`) follows the
  same image/link rules as the other flagships.
