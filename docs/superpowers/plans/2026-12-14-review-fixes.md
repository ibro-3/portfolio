# Portfolio Review Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use subagent-driven-development (recommended) or executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the findings of the 2026-12-14 review: media upscaling, card text clipping, duplicated actions, small geometry/a11y nits, and the section-rhythm FAILs at tablet and phone widths; then re-run the finish gate.

**Architecture:** Vite + React + TypeScript single page checked on the built page (`dist/index.html`). Three implementation tasks (header/hero/footer/misc, cards/media, rhythm) followed by one verification task. The rhythm task depends on the first two, so the order matters.

**Tech Stack:** React 19, TypeScript, Vite 8, Vitest 5 + Testing Library, oxlint, the taste-skill kit at `$SKILL` (checker scripts only; never edit the kit).

**Spec:** No separate spec. The authorities are `layout-v4.md` (layout, read from `$SKILL/references/layout-v4.md`), `.taste-skill/gate.json` + `.taste-skill/waivers.json` (recorded gate state), and the review in this session.

## Global Constraints

- `SKILL=/home/ibro/.config/opencode/skills/taste-skill`. Run every check from the project root.
- Never edit the kit's files (`$SKILL/assets`, `$SKILL/scripts`, `$SKILL/references`). A check that flags a kit file is reported, not silenced.
- Never game a check. A FAIL judged false is waived in `.taste-skill/waivers.json` with its reason, never hidden.
- Kind: service. Page type `service`, site-kind `other`. Palette is fixed (teal `#06525c` on paper `#f7f9f8`); never violet.
- No invented content: every claim comes from the repo data, the README or the existing page.
- Contacts: the owner's real inbox stays; no phone, postcode or street number appears.
- The checked artifact is the built page: `npm run build`, then run the checker against `dist/index.html`.
- Checker Chrome profiles and crops go under `/tmp/opencode/` or `.taste-skill/` (both gitignored); never into the source tree.
- Every task ends green: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`.
- The last gate run spent its 3-round budget and predates HEAD. Task 4 re-arms it:
  `node $SKILL/scripts/gate.mjs --start dist/index.html --root dist --kind service --category "software engineering services" --primary "Contact Me"`.
- Accepted/waived findings, do not chase: `copy-headings` (waived), `no-visual` on `#projects`/`#hire` (waived), `card-visual` (waived), `scroll-linked`/`scroll-reveal` inside the dealt word-highlight moment (expected), `photo-set` (real screenshots), slow-network `empty-visual`, `nav-labels` on the skip link, `no-visual` on the hero at 1024 (WARN), hero `empty-area` (WARN).

---

### Task 1: Header, hero, footer and small geometry

**Files:**
- Modify: `src/components/Header.tsx`, `src/components/Hero.tsx`, `src/components/Footer.tsx`, `src/data/projects.ts`
- Modify: `src/styles/components.css`, `src/styles/base.css`
- Test: `src/styles/motion.test.ts` only if a guard changes

**Interfaces:**
- Produces: the header has no visible CTA on desktop (the hero carries it); the menu holds the CTA on phones. Later tasks measure the same `--h` bands.

- **Step 1: One primary action per screen.** Move the `Contact Me` CTA inside `<nav class="nav__links">` as its last child in `Header.tsx`. Add `@media (min-width: 821px) { .nav__cta { display: none } }` and give it menu spacing at ≤820 (`margin-top: var(--s-3)`). The phone header bar then holds only the logo and the menu toggle.
- **Step 2: h1 at 1024.** `h1 { font-size: clamp(2.2rem, 4.3vw, 3.9rem) }` in `base.css`. Target: at most 3 lines at 1024 (currently 4 at 61.4px).
- **Step 3: Visible link hover.** `.link:hover { color: var(--p-inv-surface); text-decoration-thickness: 2px }` so "See the Work" answers the pointer.
- **Step 4: Filter chips on one line at 1440.** Shorten only the filter labels in `CATEGORY_FILTERS` (`src/data/projects.ts`): `React & Web` → `React`, `Python & ML` → `Python`, `Rust & Desktop` → `Rust`. Card meta labels keep their full names.
- **Step 5: One h3 size.** Base `h3` becomes `1.15rem`; delete the `.card__title { font-size: 1.3rem }` override so every h3 is one size at every width.
- **Step 6: Footer nits.**
  - `padding-top` of `.footer` is `var(--s-7)` so the closing h2 clears the ground change (`flush`).
  - `.footer ul a { min-width: 44px }` so the "X" link is a 44px tap target.
  - Reduce the footer's empty area: raise `.footer__call`'s `max-width` to `900px` and make the call type larger/denser (h2 at the page h2 scale, lead, button, mail line). If the checker still reports `empty-area` over 35%, at ≥1024 put `.footer__call` and `.footer__end` in two columns (a deliberate deviation from layout-v4's stacked footer, recorded as a ruling) and verify with the checker.
- **Step 7: Verify.**
  - `npm test && npm run typecheck && npm run lint && npm run build`
  - `node $SKILL/scripts/consistency.mjs dist/index.html --quick --widths 1440,390 --profile /tmp/opencode/chrome-check --page service --category "software engineering services" --primary "Contact Me" --out /tmp/opencode/task1`
  - Expected: no `action-repeat`, `hover`, `tab-wrap`, `flush`, `tap-size` or `heading-scale` finding for these elements; `empty-area` on the footer under 35%.

---

### Task 2: Project cards and image sources

**Files:**
- Modify: `src/components/ProjectCard.tsx`, `src/components/ProjectGrid.tsx`, `src/components/Hero.tsx`, `src/components/FeaturedWork.tsx`, `src/data/curated.json`
- Modify: `src/styles/components.css`
- Test: `src/styles/motion.test.ts`, `src/components/ProjectGrid.test.tsx`

**Interfaces:**
- Produces: every `<img>` declares a `sizes` that matches its rendered slot; project cards hold their full text.

- **Step 1: Card text first.**
  - Delete `content-visibility: auto` and `contain-intrinsic-size` from `.card` and `.card--row` (only ~10 cards; the WEB guidelines ask for virtualization past 50).
  - Delete `height: 100%` from `.card` and set `.project-grid { align-items: start }`.
  - Delete the `.card__desc-clip` wrapper in `ProjectCard.tsx` and the `-webkit-line-clamp`/`-webkit-box` on `.card__desc`; keep `overflow-wrap: break-word`. Cards may grow; Task 3 owns the section budget.
  - Update `src/styles/motion.test.ts`: replace the "clamps card descriptions" guard with guards that `.card__desc` has no line clamp and `.card` has no `content-visibility`.
- **Step 2: Correct `sizes`.** The page stacks at ≤820, so the slot is much wider than the current 342px claim:
  - `Hero.tsx`: `sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 820px) calc(100vw - 128px), 588px"`
  - `curated.json` ydj2: `"(max-width: 640px) calc(100vw - 32px), (max-width: 820px) calc(100vw - 128px), 588px"`
  - `curated.json` material3-github-profile: `"(max-width: 640px) calc(100vw - 32px), (max-width: 820px) calc(100vw - 128px), 1152px"`
  - `curated.json` nowpill: `"(max-width: 640px) calc(100vw - 32px), 400px"`
  - `ProjectCard.tsx` fallback: `"(max-width: 640px) calc(100vw - 32px), (max-width: 820px) calc((100vw - 144px) / 2), 576px"`
- **Step 3: NowPill gets a second real screen.** In `FeaturedWork.tsx`, beside the habits screenshot show `./img/nowpill-store-today.png` (1080×2160, alt "NowPill today screen with tasks and habits", lazy) in a second `frame--phone`, each about half the row. This lifts `#mobile`'s visual coverage from 19% to about 38% and uses an existing asset.
- **Step 4: Verify.**
  - `npm test && npm run typecheck && npm run lint && npm run build`
  - `node $SKILL/scripts/consistency.mjs dist/index.html --widths 1440,820,768 --profile /tmp/opencode/chrome-check --page service --category "software engineering services" --primary "Contact Me" --out /tmp/opencode/task2`
  - Expected: no `photo-upscale`, `overlap-text`, `cut-text` or `container-edges` finding; `no-visual` on `#mobile` clears at 1440.

---

### Task 3: Section rhythm and screen budget

**Files:**
- Modify: `src/styles/components.css`, `src/components/ContactForm.tsx`, `src/components/ProjectGrid.tsx`
- Test: `src/components/ProjectGrid.test.tsx` if the phone cap changes

**Interfaces:**
- Consumes Tasks 1 and 2. Produces the final rhythm model.

- **Step 1: The box.** `layout-v4.md` §2: `main > section` and `footer.closing` are `height: calc(var(--h,1) * 100svh)`, never `min-height` alone. Apply that to `.hero, .statement, .section, .footer`, keep `--h: 1|2`, keep the top-aligned content (never centre it). Ruling: keep `100svh` at every width (not `100lvh` on phones) - on a real phone `lvh` hides content under the browser chrome, and the headless checker cannot tell the difference.
- **Step 2: Fit each band.** With exact heights, trim content until every band is exactly 1 or 2 screens at 1440x900, 1024x768, 820x1180, 768x1024 and 390x844:
  - 1024: `#work` is 887px and `#hire` 856px for a 768px screen - trim ~120px and ~90px (e.g. lower `--p-h` for the wide frame, tighter section padding).
  - 768: `#hire` is 1068px - trim 44px.
  - 390: `#work` 877, `#mobile` 848, `#directory` 921 - trim 33/4/77px (a 2-column feature grid on the phone is the cleanest cut). `#projects` overflows two screens - set `PHONE_MAX_VISIBLE_PROJECTS` to 4 and update its test. `#hire` holds ~1000px of content: give it two screens as two groups (heading group in the first tile, the form starting on the second tile) instead of one tall pile. The footer goes back to `--h: 1` on the phone unless two groups are needed.
  - Do not hide content with `overflow: hidden`; cut or regroup it.
- **Step 3: Symmetric gaps.** At a ground change the space above and below the edge must match within 25% (the `section-gaps` finding). Make the padding at the edge symmetric per band (the checker names the exact numbers; e.g. 60px inside vs 314px outside around `#mobile`). Prefer giving a short band more content over padding tricks.
- **Step 4: Verify.**
  - `npm test && npm run typecheck && npm run lint && npm run build`
  - `node $SKILL/scripts/consistency.mjs dist/index.html --widths 1440,1024,820,768,390 --rhythm-widths 1440,820,768,390 --profile /tmp/opencode/chrome-check --page service --category "software engineering services" --primary "Contact Me" --out /tmp/opencode/task3`
  - Expected: zero `section-height`, `one-section` and `section-gaps` FAILs (WARNs for accepted findings only).
  - `node $SKILL/assets/layout/check.mjs --url dist/index.html --profile /tmp/opencode/chrome-check --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots /tmp/opencode/task3-layout`
  - Expected: no findings.

---

### Task 4: Final verification and gate

**Files:**
- Modify: `.taste-skill/waivers.json` only for a genuinely false finding, each with its reason
- Modify: `.taste-skill/gate.json` (written by the gate itself)

- **Step 1: Full suite.** `npm test && npm run typecheck && npm run lint && npm run build`
- **Step 2: Copy lint on the rendered page.** The static `index.html` is a React shell, so lint the rendered snapshot a consistency run writes (`/tmp/opencode/.../rendered.html`) with `node $SKILL/scripts/copy-lint.mjs <rendered.html> --kind service`. Fix every FAIL; every kept WARN is reported with why.
- **Step 3: Full consistency + layout check** as in Task 3, all widths, and record the remaining FAIL/WARN ids.
- **Step 4: Re-arm and run the gate.**
  `node $SKILL/scripts/gate.mjs --start dist/index.html --root dist --kind service --category "software engineering services" --primary "Contact Me"`
  then `node $SKILL/scripts/gate.mjs dist/index.html`, at most 3 rounds. Fix what it lists; never edit `gate.json` by hand. A FAIL judged false is waived with its reason. Report the final `GATE:` line.
- **Step 5: Final whole-branch review** (fresh reviewer over the whole diff from the branch base) and address its findings.
- **Step 6: Commit** the final state with a message naming the review fixes.
