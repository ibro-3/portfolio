# Portfolio Finish Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Close the taste-skill finish gate on the portfolio (last recorded run: GATE: OPEN, 8 blocking fails) and fix the review findings around copy, rhythm, density, motion and sharing.

**Architecture:** This is a Vite + React + TypeScript single page. The finish gate runs against the built page (`dist/index.html`), so every verification step rebuilds first. Work is ordered so that content decisions land before layout measurements, and layout lands before the final gate: copy → controls → header → projects → footer → rhythm → head/SEO → full verification.

**Tech Stack:** React 19, TypeScript, Vite 8, Vitest 5 + Testing Library + axe-core, oxlint, the taste-skill kit at `$SKILL` (checker scripts only; never edit the kit).

**Spec:** No separate spec document. The durable artifacts this plan implements are: `.taste-skill/gate.json` (last recorded gate run), `.taste-skill/consistency/report.json` (older consistency run), `docs/web-interface-review.md` (interface review) and the review findings agreed in the session. Read all four before starting. The gate is authoritative where they disagree, and a fresh baseline (Task 1) overrides all of them.

## Global Constraints

- `SKILL=/home/ibro/.config/opencode/skills/taste-skill` (if absent: `/home/ibro/.agents/skills/design-taste-frontend`). Run every check from the project root.
- Never edit the kit's own files (`$SKILL/assets`, `$SKILL/scripts`, `$SKILL/references`). A check that flags a kit file is reported, not silenced.
- Never game a check. A FAIL judged false is waived in `.taste-skill/waivers.json` with the reason, never hidden.
- The palette is fixed: teal ink `#06525c` on paper `#f7f9f8`, surfaces `#ebf0ee` / `#205d66`. Never violet or lavender anywhere in the page's own design.
- No invented content: descriptions, stars, dates, counts come from `src/data/curated.json`, `src/data/repos.generated.json` or the README. No invented reviews, customers or figures.
- One h1, skip link first, landmarks header/main/footer, every control named, `:focus-visible` ring on every surface.
- No new runtime dependencies. The current-section marker uses the platform `IntersectionObserver`; it degrades to no marker.
- Every task ends green: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`.
- Do not delete `legacy-static.html`, `assets/` or `shots/` in this plan; the README defers that until the live site is verified (see Deferred).
- Contacts: the owner's real inbox and profile URLs stay; no phone number, no postcode, no street number appears anywhere.

## Review Focus

Failure modes this plan implies but no existing test exercises, most likely first. Each gets its test in the task named.

1. **The weekly GitHub sync grows the projects index past its 2-screen budget** → the index caps what it renders and links to GitHub for the rest (Task 5).
2. **The header row overflows between 641px and 820px once nav labels get longer** → the menu breakpoint moves to 820px, guarded by a CSS test (Task 4).
3. **Long project descriptions make card rows grow without bound** → descriptions are line-clamped, guarded by a CSS test (Task 5).
4. **An anchor in the header points at a section that no longer exists after renames** → a test resolves every in-page nav link against the rendered document (Task 4).
5. **The contact select is the first invalid field but focus lands elsewhere** → a form test asserts focus moves to the select (Task 2).

---

### Task 1: Version control baseline and fresh gate baseline

**Files:**
- Modify: `.gitignore`
- Create: git repository at the project root

**Interfaces:**
- Produces: a committed baseline commit and a fresh `GATE:` line recorded in `.taste-skill/gate.json`, which later tasks trust.

- [ ] **Step 1: Initialize the repository (it is not one yet)**

```bash
git init -b main
```

- [ ] **Step 2: Update `.gitignore`** so check artifacts never get committed

```
node_modules/
dist/
.superpowers/
.taste-skill/chrome-*/
shots/
```

`shots/` is a working artifact folder the README already marks for deletion; `.taste-skill/chrome-*` are Chrome profiles. `.taste-skill/gate.json`, `waivers.json` and `history.json` MUST stay tracked.

- [ ] **Step 3: Commit the baseline as it stands**

```bash
git add -A
git commit -m "chore: baseline before finish pass"
```

- [ ] **Step 4: Run the project checks to confirm the baseline is green**

Run: `npm test && npm run typecheck && npm run lint && npm run build`
Expected: all pass. If any fails, fix it in this task before continuing.

- [ ] **Step 5: Re-baseline the finish gate**

The last gate run predates the latest source edits, and its 3-round budget is used. Rebuild, then re-arm:

```bash
npm run build
node "$SKILL/scripts/gate.mjs" --start dist/index.html --root dist --kind service \
  --category "software engineering services" --primary "Contact Me"
node "$SKILL/scripts/gate.mjs" dist/index.html
```

Expected: a `GATE:` line. Copy the full list of FAILs into the working notes. If the gate refuses because the round cap is spent, ask the human before overriding it; never edit `.taste-skill/gate.json` by hand.

- [ ] **Step 6: Commit the baseline gate state**

```bash
git add .taste-skill/gate.json
git commit -m "chore: record finish-gate baseline"
```

---

### Task 2: Copy pass - one voice, no fact twice

**Files:**
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/Approach.tsx`
- Modify: `src/components/ContactForm.tsx`
- Modify: `src/components/Footer.tsx`
- Modify: `src/components/FeaturedWork.tsx`
- Test: `src/App.test.tsx`
- Test: `src/components/ContactForm.test.tsx`

**Interfaces:**
- Produces: the final section headings other tasks reference: `#work` → h2 `Expressive Profile`, `#mobile` → h2 `NowPill`, `#directory` → h2 `Yellow Djibouti`, `#projects` → h2 `Projects`, `#about` → h2 `Approach`, `#hire` → h2 `Send a Message`, footer CTA → h2 `Contact About a Project`.

- [ ] **Step 1: Update the failing expectations first**

In `src/App.test.tsx`, change the h1 expectation to the new name and add an assertion that the statement band carries different words than the hero:

```tsx
expect(screen.getByRole("heading", { level: 1, name: "Ibrahim: software engineer for hire" })).toBeInTheDocument();
const heroLead = screen.getByText(/public repositories are on GitHub/i).closest("p")!.textContent ?? "";
const statement = screen.getByText(/Small releases/i).textContent ?? "";
expect(statement).not.toBe(heroLead);
expect(heroLead).not.toMatch(/Small releases/i);
```

In `src/components/ContactForm.test.tsx`, add the Review-Focus test:

```tsx
it("focuses the select when it is the first invalid field", () => {
  const { container } = render(<ContactForm />);
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ada" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
  fireEvent.submit(container.querySelector("form")!);
  expect(document.activeElement).toBe(screen.getByLabelText("Contacting About"));
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test -- src/App.test.tsx src/components/ContactForm.test.tsx`
Expected: FAIL - old h1 text, statement text missing.

- [ ] **Step 3: Rewrite the copy**

`src/components/Hero.tsx`:
- h1: `Ibrahim: software engineer for hire`
- Lead: `I'm Ibrahim. I build Flutter apps, React interfaces and Django services, and N public repositories are on GitHub.` (`N` stays the live `formatNumber(repoCount)`.)

`src/components/Approach.tsx` - the statement says something the hero does not: how the work ships. Replace the statement text with:

> `Small releases, tested at every layer: a Flutter app and its Dart core, a React screen and its Vitest suite, a Django API and its migrations - shipped in Docker.`

Wrap `shipped in Docker` in `<strong>`. Replace `<p className="t-label">Approach</p>` with `<h2 className="t-label">Approach</h2>` and drop the now-redundant `aria-label="Approach"` (keep `aria-labelledby` only if an id is added; simplest: keep the section's `aria-label` removed and let the h2 name it).

`src/components/FeaturedWork.tsx` - h2s become: `Expressive Profile`, `NowPill`, `Yellow Djibouti`. Move the old descriptive sentences into each section's `t-lead`. Update the heading assertions in `src/App.test.tsx` and `src/components/FeaturedWork.test.tsx` to the new names (every assertion that names an h2).

`src/components/ContactForm.tsx`:
- h2: `Send a Message`
- Delete the `hire-icons` figure entirely (the same six tool icons already appear once in Approach).
- Delete the GitHub / LinkedIn / X paragraphs (they move to the footer in Task 6); keep the direct email line.
- Lead: `Tell me about a role or a project. The form opens your email app with the message ready to send.`

`src/components/Footer.tsx` - the CTA heading stays `Contact About a Project`; the `#hire` link label becomes `Send a Message`.

- [ ] **Step 4: Run tests and the copy linter**

Run: `npm test && npm run build`
Then: `node "$SKILL/scripts/copy-lint.mjs" dist/index.html --kind service`
Expected: tests pass; copy-lint reports no FAIL. Fix every WARN or note here why it stays.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "copy: remove duplicated facts, align headings and nav"
```

---

### Task 3: Hero action hierarchy and hover coverage

**Files:**
- Modify: `src/components/Hero.tsx`
- Modify: `src/styles/components.css`
- Test: `src/styles/motion.test.ts`

**Interfaces:**
- Consumes: the hero markup from Task 2.
- Produces: `.btn--secondary` and `.btn--xl` no longer exist; the hero has one `.btn--primary` and one `.link`.

- [ ] **Step 1: Add the failing CSS guard**

Append to `src/styles/motion.test.ts`:

```ts
it("keeps one filled button style - no low-contrast secondary button", () => {
  expect(css).not.toMatch(/\.btn--secondary/);
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `npm test -- src/styles/motion.test.ts`
Expected: FAIL - `.btn--secondary` exists.

- [ ] **Step 3: Change the hero's second action to a link**

In `Hero.tsx` replace the secondary anchor with:

```tsx
<a className="link" href="#work">See the Work</a>
```

In `components.css` delete `.btn--secondary`, `.btn--secondary:hover`, `.btn--xl`. Give `.link` a drawn hover underline:

```css
.link:hover { text-decoration-thickness: 2px; }
.link:focus-visible { text-decoration-thickness: 2px; }
```

Every linked card and linked photo must answer the pointer: keep `.card:hover` (lifts 2px, zooms its shot to 1.03) and add:

```css
.frame a:hover img, a:hover > .frame img { transform: scale(1.02); }
.frame img { transition: transform 220ms ease-out; }
```

- [ ] **Step 4: Verify**

Run: `npm test && npm run typecheck && npm run lint && npm run build`
Then: `node "$SKILL/scripts/consistency.mjs" dist/index.html --quick --widths 1440,390 \
  --profile .taste-skill/chrome-check --page service \
  --category "software engineering services" --primary "Contact Me"`
Expected: no `button-contrast` and no `hover-move` finding for these elements. If `hover-move` names a different card, add the missing hover state to exactly that card's class.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "motion: one button style, pointer feedback on every linked card"
```

---

### Task 4: Header - current section, menu state, 820px breakpoint

**Files:**
- Create: `src/lib/useCurrentSection.ts`
- Create: `src/lib/useCurrentSection.test.ts`
- Create: `src/components/Header.test.tsx`
- Modify: `src/components/Header.tsx`
- Modify: `src/styles/components.css`
- Test: `src/styles/motion.test.ts`

**Interfaces:**
- Produces: `pickCurrentSection(entries: { id: string; top: number }[], y: number): string | null` and `useCurrentSection(ids: string[]): string | null`, both exported from `src/lib/useCurrentSection.ts`. `Header` keeps its zero-prop signature.

- [ ] **Step 1: Write the failing tests**

`src/lib/useCurrentSection.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { pickCurrentSection } from "./useCurrentSection";

const entries = [
  { id: "work", top: 900 },
  { id: "mobile", top: 1800 },
  { id: "projects", top: 2700 },
];

describe("pickCurrentSection", () => {
  it("returns the last section whose top is above the probe line", () => {
    expect(pickCurrentSection(entries, 0)).toBeNull();
    expect(pickCurrentSection(entries, 950)).toBe("work");
    expect(pickCurrentSection(entries, 1800)).toBe("mobile");
    expect(pickCurrentSection(entries, 5000)).toBe("projects");
  });
  it("returns null when there are no sections", () => {
    expect(pickCurrentSection([], 100)).toBeNull();
  });
});
```

`src/components/Header.test.tsx`:

```tsx
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App";
import { Header } from "./Header";

describe("Header", () => {
  it("announces the menu state and closes on Escape", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    const close = screen.getByRole("button", { name: "Close Menu" });
    expect(close).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it("points every in-page nav link at an element that exists", () => {
    render(<App />);
    for (const link of screen.getAllByRole("link")) {
      const href = link.getAttribute("href");
      if (href?.startsWith("#")) expect(document.querySelector(href), href).not.toBeNull();
    }
  });
});
```

CSS guard in `src/styles/motion.test.ts` - add a helper that slices one media block:

```ts
const media820 = css.slice(css.indexOf("@media (max-width: 820px)")).split("@media")[0];
it("hands the header to the menu button at 820px", () => {
  expect(media820).toMatch(/\.nav__toggle\s*\{[^}]*display:\s*inline-flex/);
  expect(media820).toMatch(/\.nav__links\s*\{[^}]*display:\s*none/);
});
```

- [ ] **Step 2: Run to verify they fail**

Run: `npm test -- src/lib/useCurrentSection.test.ts src/components/Header.test.tsx src/styles/motion.test.ts`
Expected: FAIL - module missing, "Close Menu" not found, media guard fails.

- [ ] **Step 3: Implement `useCurrentSection`**

```ts
export function pickCurrentSection(entries: { id: string; top: number }[], y: number): string | null
export function useCurrentSection(ids: string[]): string | null
```

`pickCurrentSection` sorts a copy of `entries` by `top` and returns the id of the last entry with `top <= y + 1`, or `null`. The hook: if `typeof IntersectionObserver === "undefined"` return `null`; otherwise observe `document.getElementById(id)` for each id with `rootMargin: "-45% 0px -45% 0px"` and keep the id of the first intersecting entry whose `top` is closest to the viewport middle, using `pickCurrentSection` over entries collected from `entry.boundingClientRect.top + window.scrollY`. Clean up all observers on unmount.

- [ ] **Step 4: Wire the header**

- `const current = useCurrentSection(["work", "mobile", "projects", "about"]);`
- Each section link: `aria-current={current === id ? "location" : undefined}` and `className={current === id ? "is-current" : undefined}`. The link list becomes `{ href: "#work", id: "work", label: "Expressive Profile" }`, `{ href: "#mobile", id: "mobile", label: "NowPill" }`, `{ href: "#projects", id: "projects", label: "Projects" }`, `{ href: "#about", id: "about", label: "Approach" }`, plus the external GitHub link unchanged.
- Toggle: `aria-label={open ? "Close Menu" : "Menu"}`; when open, add a `keydown` listener on `document` that closes on `Escape` (remove on cleanup).
- CSS: `.nav__links a[aria-current] { color: var(--p-accent); text-decoration: underline; text-underline-offset: 6px; }`
- Move the `.nav__toggle { display: inline-flex }` rule and the mobile dropdown rules from the `max-width: 640px` block into the `max-width: 820px` block.

- [ ] **Step 5: Run tests and the quick checker**

Run: `npm test && npm run typecheck && npm run lint && npm run build`
Then: `node "$SKILL/scripts/consistency.mjs" dist/index.html --quick --widths 1440,390 \
  --profile .taste-skill/chrome-check --page service \
  --category "software engineering services" --primary "Contact Me"`
Expected: no `nav-current` and no `nav-labels` finding against the header's own links.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "nav: mark the current section, announce menu state, break at 820px"
```

---

### Task 5: Projects index - bounded, dense, visual where it is real

**Files:**
- Modify: `src/components/ProjectGrid.tsx`
- Modify: `src/components/ProjectCard.tsx`
- Modify: `src/styles/components.css`
- Test: `src/components/ProjectGrid.test.tsx`
- Test: `src/styles/motion.test.ts`

**Interfaces:**
- Consumes: `Project` from `src/data/projects.ts`, unchanged.
- Produces: `export const MAX_VISIBLE_PROJECTS = 10` from `ProjectGrid.tsx`; `ProjectCard({ project, showScreenshot = true }: { project: Project; showScreenshot?: boolean })`; `ProjectGrid({ projects })` keeps its signature.

- [ ] **Step 1: Write the failing tests**

In `ProjectGrid.test.tsx` (the import becomes `import { MAX_VISIBLE_PROJECTS, ProjectGrid } from "./ProjectGrid";`):

```ts
const many: Project[] = Array.from({ length: 20 }, (_, i) => ({
  ...projects[0], id: `repo-${i}`, title: `Repo ${i}`,
  updatedAt: `2026-01-${String((i % 28) + 1).padStart(2, "0")}T00:00:00Z`,
}));

it("caps the rendered index and points the rest at GitHub", () => {
  render(<ProjectGrid projects={many} />);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(MAX_VISIBLE_PROJECTS);
  expect(screen.getByRole("link", { name: /all 20 repositories on GitHub/i }))
    .toHaveAttribute("href", "https://github.com/ibro-3");
});

it("still shows a project that only a filter can reach", () => {
  render(<ProjectGrid projects={many} />);
  fireEvent.click(screen.getByRole("button", { name: /Flutter/ }));
  fireEvent.change(screen.getByLabelText("Search Projects"), { target: { value: "Repo 15" } });
  expect(screen.getByRole("heading", { name: "Repo 15" })).toBeInTheDocument();
});

it("never shows the same screenshot twice in the section", () => {
  const shotProject: Project = {
    ...projects[0], id: "wishare", title: "Wishare",
    screenshot: { src: "./img/wishare-showcase.png", width: 400, height: 620, alt: "Wishare send screen" },
  };
  const { container } = render(<ProjectGrid projects={[shotProject]} />);
  const srcs = [...container.querySelectorAll("img")].map((img) => img.getAttribute("src"));
  expect(srcs.length).toBeGreaterThan(0);
  expect(new Set(srcs).size).toBe(srcs.length);
});
```

CSS guards in `motion.test.ts`:

```ts
it("clamps card descriptions so rows stay short", () => {
  expect(css).toMatch(/\.card__desc\s*\{[^}]*-webkit-line-clamp:\s*2/);
});
```

- [ ] **Step 2: Run to verify they fail**

Run: `npm test -- src/components/ProjectGrid.test.tsx src/styles/motion.test.ts`
Expected: FAIL - `MAX_VISIBLE_PROJECTS` undefined, 20 cards rendered, no GitHub link.

- [ ] **Step 3: Implement the cap**

In `ProjectGrid.tsx`:

```ts
export const MAX_VISIBLE_PROJECTS = 10;
const visible = filtered.slice(0, MAX_VISIBLE_PROJECTS);
const hiddenCount = filtered.length - visible.length;
```

Render `visible` in the grid. Under the results count, when `hiddenCount > 0`, render:

```tsx
<p className="index-note">
  Showing {formatNumber(visible.length)} of {formatNumber(filtered.length)}.
  <a className="link" href="https://github.com/ibro-3" target="_blank" rel="noreferrer">
    See all {formatNumber(filtered.length)} repositories on GitHub
  </a>
</p>
```

Sort `projects` by `updatedAt` descending before filtering so the cap always keeps the newest. The results count stays the full filtered count.

- [ ] **Step 4: Compact the card into a row**

`ProjectCard` renders `article.card.card--row`: meta line (category · updated · stars), h3 title, 2-line-clamped description, at most 3 tags, inline links. Delete the 16:9 `card__panel` for screenshot-less projects (the language already shows in the meta line) and render `card__shot` only when a screenshot exists and `showScreenshot` is true, at a fixed 96px height on desktop.

CSS:

```css
.card__desc { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
@media (max-width: 640px) { .card__tags { display: none; } }
```

- [ ] **Step 5: Give the section one real visual**

Pick the first indexed project that ships a screenshot: `const shotProject = projects.find((p) => p.screenshot);`. When it exists, render it beside the section head text in a `frame frame--phone`, and pass `showScreenshot={false}` to that project's card so the photograph is never repeated:

```tsx
{shotProject?.screenshot ? (
  <figure className="frame frame--phone">
    <img src={shotProject.screenshot.src} width={shotProject.screenshot.width}
         height={shotProject.screenshot.height} alt={shotProject.screenshot.alt} loading="lazy" />
  </figure>
) : null}
```

- [ ] **Step 6: Verify the section fits its 2-screen budget**

Run: `npm run build`
Then: `node "$SKILL/scripts/consistency.mjs" dist/index.html --quick --widths 1440,390 \
  --profile .taste-skill/chrome-check --page service \
  --category "software engineering services" --primary "Contact Me"`
Expected: no `section-height` finding for `#projects`. If `no-visual` still appears, record a waiver in `.taste-skill/waivers.json`:

```json
{ "check": "no-visual", "target": "#projects",
  "reason": "The repository index is a textual catalogue by design; only 1 of its 10 indexed repositories ships a screenshot, and inventing UI for the others would be fabrication." }
```

- [ ] **Step 7: Run all checks and commit**

Run: `npm test && npm run typecheck && npm run lint && npm run build`

```bash
git add -A
git commit -m "projects: bounded dense index with a real visual"
```

---

### Task 6: Footer - one filled screen, two children, contact links move here

**Files:**
- Modify: `src/components/Footer.tsx`
- Modify: `src/styles/components.css`

**Interfaces:**
- Consumes: `CONTACT_EMAIL` from `src/lib/contact.ts` and the social URLs removed from `ContactForm` in Task 2.
- Produces: `.wrap` has exactly two element children: `.footer__call` and `.footer__end`.

- [ ] **Step 1: Restructure the markup**

```tsx
<footer className="footer closing" id="contact" aria-labelledby="close-h">
  <div className="wrap">
    <div className="footer__call">
      <h2 id="close-h">Contact About a Project</h2>
      <p className="t-lead">Send a message and it opens in your email app.</p>
      <a className="btn btn--primary" href="#hire">Contact Me</a>
    </div>
    <div className="footer__end">
      <div className="footer__grid">
        <a className="nav__logo nav__logo--light" href="#top" aria-label="Ibrahim - back to top">…</a>
        {COLUMNS.map(/* unchanged rendering */)}
      </div>
      <div className="footer__legal">…</div>
    </div>
  </div>
</footer>
```

`COLUMNS` gains a fourth column `Elsewhere`: `GitHub Profile` (https://github.com/ibro-3), `LinkedIn` (https://linkedin.com/in/ibro-3), `X` (https://x.com/ibro_3) and `Email` (`mailto:${CONTACT_EMAIL}`). The `Contact` column keeps `Send a Message` → `#hire`.

- [ ] **Step 2: Fill the screen**

CSS: `.footer { height: auto; min-height: calc(var(--h, 1) * 100svh); }`, `.footer__grid { grid-template-columns: 1.6fr repeat(4, 1fr); }`, `.footer__call { max-width: 720px; }`, and let `.footer__grid` keep `margin-top: auto` so the links sit at the bottom above the legal row. Increase the footer h2 to the page h2 scale (it already is) and give `.footer__call` a `margin-bottom: var(--s-7)`.

- [ ] **Step 3: Verify the footer findings are gone**

Run: `npm run build`
Then: `node "$SKILL/scripts/consistency.mjs" dist/index.html --quick --widths 1440,390 \
  --profile .taste-skill/chrome-check --page service \
  --category "software engineering services" --primary "Contact Me"`
Expected: no `empty-area` and no `container-edges` finding for `footer#contact`.

- [ ] **Step 4: Run all checks and commit**

Run: `npm test && npm run typecheck && npm run lint && npm run build`

```bash
git add -A
git commit -m "footer: fill one screen and hold the contact links"
```

---

### Task 7: Screen rhythm - every section on whole screens

**Files:**
- Modify: `src/styles/components.css`
- Modify: `src/components/FeaturedWork.tsx` (drop `section--screen`)
- Modify: `src/components/ContactForm.tsx` (drop `section--screen`)

**Interfaces:**
- Produces: every top-level band (`.hero`, `.statement`, `.section`, `.footer`) is exactly `--h × 100svh` tall with `--h` in `{1, 2}` at every checked width.

- [ ] **Step 1: Establish the budget model**

```css
.hero, .statement, .section, .footer { min-height: calc(var(--h, 1) * 100svh); }
#about, #work, #mobile, #directory, #hire, .hero, .footer { --h: 1; }
#projects { --h: 2; }
@media (max-width: 1100px) {
  #work, #mobile, #directory, #hire { --h: 2; }
}
```

Delete `.section--screen` (its `min-height: 100svh` and flex centering duplicate the model) and its usages. Keep `.statement`, `.hero` and `.footer` display rules.

- [ ] **Step 2: Measure every width**

Run: `npm run build`
Then: `node "$SKILL/scripts/consistency.mjs" dist/index.html \
  --widths 1440,1024,820,768,390 --rhythm-widths 1440,820,768,390 \
  --profile .taste-skill/chrome-check --page service \
  --category "software engineering services" --primary "Contact Me"`

Expected: every `section-height`, `one-section`, `section-air` and `section-gaps` finding is gone. For any section still flagged: if it is under 2 screens, raise its `--h` to 2; if it is over 2, cut content (tighten padding, stack the feature grid earlier, clamp media heights) - never hide content to pass.

- [ ] **Step 3: Fix the remaining geometry findings**

The same report may still name `hole`, `empty-area`, `proximity` or `cut-text`. Fix each by adjusting that section's internal spacing (not by changing the check): a hole means a stacked split with a fixed-height frame - reduce the frame height at that width; proximity means a visual starts under 20px below its text - add the section's normal gap.

- [ ] **Step 4: Full checker at every width**

Run: `node "$SKILL/assets/layout/check.mjs" --url dist/index.html \
  --profile .taste-skill/chrome-check \
  --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots shots/layout`

Expected: no findings. Fix everything it reports (no `--no-stress`).

- [ ] **Step 5: Run all checks and commit**

Run: `npm test && npm run typecheck && npm run lint && npm run build`

```bash
git add -A
git commit -m "rhythm: explicit per-section screen budget"
```

---

### Task 8: Head and sharing

**Files:**
- Modify: `index.html`
- Create: `src/head.test.ts`

**Interfaces:**
- Produces: absolute sharing metadata for the canonical origin `https://ibro-3.github.io/`.

- [ ] **Step 1: Write the failing test**

`src/head.test.ts`:

```ts
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

describe("head metadata", () => {
  it("shares an absolute og:image", () => {
    expect(html).toMatch(/property="og:image"\s+content="https:\/\/ibro-3\.github\.io\/share\.jpg"/);
  });
  it("declares a canonical URL and og:url", () => {
    expect(html).toMatch(/<link rel="canonical" href="https:\/\/ibro-3\.github\.io\/" \/>/);
    expect(html).toMatch(/property="og:url"\s+content="https:\/\/ibro-3\.github\.io\/"/);
  });
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `npm test -- src/head.test.ts`
Expected: FAIL - the og:image is relative.

- [ ] **Step 3: Fix the head**

In `index.html` replace/add:

```html
<meta property="og:image" content="https://ibro-3.github.io/share.jpg" />
<meta property="og:image:alt" content="Ibrahim's portfolio: software engineer for hire" />
<meta property="og:url" content="https://ibro-3.github.io/" />
<meta property="og:site_name" content="Ibrahim (ibro-3)" />
<meta name="twitter:title" content="Ibrahim: software engineer for hire" />
<meta name="twitter:description" content="Flutter apps, React interfaces and Django services." />
<meta name="twitter:image" content="https://ibro-3.github.io/share.jpg" />
<link rel="canonical" href="https://ibro-3.github.io/" />
```

If the final deploy origin differs, change the origin in all five places and in the test together.

- [ ] **Step 4: Run and commit**

Run: `npm test && npm run build`

```bash
git add index.html src/head.test.ts
git commit -m "head: absolute share image, canonical and twitter metadata"
```

---

### Task 9: Final verification and gate

**Files:**
- Modify: `.taste-skill/waivers.json` only if a finding is genuinely false (each with its reason)

- [ ] **Step 1: Rebuild and run the full suite in order**

```bash
npm run build
node "$SKILL/scripts/copy-lint.mjs" dist/index.html --kind service
node "$SKILL/scripts/consistency.mjs" dist/index.html --widths 1440,1024,820,768,390 \
  --rhythm-widths 1440,820,768,390 --profile .taste-skill/chrome-check --page service \
  --category "software engineering services" --primary "Contact Me"
node "$SKILL/assets/layout/check.mjs" --url dist/index.html --profile .taste-skill/chrome-check \
  --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots shots/layout
node "$SKILL/scripts/shoot.mjs" --url dist/index.html --w 1440 --out shots/1440.png --profile .taste-skill/chrome-shoot
node "$SKILL/scripts/shoot.mjs" --url dist/index.html --w 390 --out shots/390.png --profile .taste-skill/chrome-shoot
node "$SKILL/scripts/perf.mjs" dist/index.html --profile .taste-skill/chrome-perf
```

- [ ] **Step 2: Read the screenshots against the checklist**

Open `shots/1440.png` and `shots/390.png`. Check: hero alone on the first screen with its main button; one section per screen; equal left and right edges; no caption under any visual; no text cut or overlapping; every button and card answers the pointer; nothing tilted or staggered.

- [ ] **Step 3: Run the gate**

```bash
node "$SKILL/scripts/gate.mjs" dist/index.html
```

Fix what it lists and re-run until the last line is `GATE: PASS` or `GATE: OPEN`, three rounds at most. Every waiver must be listed with its reason in the final report.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "chore: finish-pass verification"
```

---

## Deferred (needs the owner's decision, not part of this plan)

- **Legacy cleanup:** `legacy-static.html`, `assets/` (38MB) and `shots/` (7MB) are deleted only after the live site is verified, per the README. They stay tracked until then.
- **Domain email:** the site uses the owner's Gmail inbox. A domain address is a launch-time choice.
- **More project screenshots:** the remaining repositories have no shipped screenshots; capturing them is content production, not a code fix.
- **Deployment origin:** the canonical URL assumes `https://ibro-3.github.io/`. Confirm before launch; Task 8 lists every place it appears.
