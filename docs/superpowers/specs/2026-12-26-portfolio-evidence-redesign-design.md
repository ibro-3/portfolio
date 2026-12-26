# Portfolio evidence-first redesign — design

Date: 2026-12-26
Status: Awaiting approval

## Intent and why

The current site (`src/App.tsx`, `src/components/FeaturedWork.tsx`, `src/components/ProjectGrid.tsx`)
reads as a generic "software engineer for hire" page plus a 10-card GitHub dump in which 9 of 10
cards are empty grey stack panels. Its strongest engineering — NowPill's 287 commits, Mailin's
Rust/GTK/WinUI core, Wishare's SRP-6a pairing, Yellow Djibouti's 155 static pages — is flattened
into one-line descriptions, so a hiring manager or client cannot judge depth in a minute.

Goal: make the portfolio an **evidence-first showcase of the most-contributed, most-recent work**,
where each featured project explains the problem, the engineering decision, and the verified result.
Benchmark: Brittany Chiang's credibility structure (positioning, real work, résumé, writing,
curated archive), with Bruno Simon's core principle — proof must match the specialty, without
gratuitous spectacle. The owner's specialty is shipping local-first/offline apps and full-stack
systems across Flutter/Dart, Rust desktop and React/Next.js, so the proof is architecture,
verified status and working links, not a 3D scene.

## Goals

- Curate featured work by real contribution volume and recency (live GitHub data), not arbitrary
  `featured` flags.
- Replace feature blurbs with short, honest case studies: problem → engineering decision →
  verified outcome → honest status.
- Demote the 10-card stack-panel catalog to a compact "Recent & active" index plus a GitHub
  archive link.
- Add a human/credibility layer: concrete hero positioning, short About/availability, résumé slot.
- Include **Yellow Djibouti** as a full case study and **NeoLink** as a curated entry for an
  owner-supplied private/unpushed project.
- Keep `npm test`, `typecheck`, `lint`, `build`, `sync:check`, accessibility review and the
  taste-skill gate passing without adding waivers.

## Non-goals and anti-goals

- No fabricated metrics, testimonials, clients, screenshots or UI mockups.
- No WebGL/3D spectacle, no changes to `assets/` or `scripts/` in the taste kit.
- Do not break the weekly GitHub sync (`scripts/sync-repos.mjs`, `.github/workflows/sync-repos.yml`)
  or the "never hand-edit `repos.generated.json`" rule.
- Do not add a backend contact service; the form stays honest `mailto:` unless the owner asks.

## Constraints

- Vite + React 19 + TypeScript, static build (`base: "./"`) deployed to GitHub Pages.
- `scripts/sync-repos.mjs` merges live GitHub fields onto `src/data/curated.json` and writes
  `src/data/repos.generated.json`; tests cover sync behavior and rendered components.
- Taste gate checks consistency, layout and copy at 1440 and 390; the existing waivers for the
  text-only index should become unnecessary as the index shrinks.
- Real screenshots currently in `public/img/`: `m3-editor`, `m3-projects`, `nowpill-store-habits`,
  `nowpill-store-today`, `ydj2-home`, `wishare-showcase`. Mailin and YtDlp have no screenshot;
  they get honest technical visuals (architecture/diagram or labelled stack panels), not invented UI.

## Approaches

1. **Evidence-first portfolio (chosen).** Data-driven curation + case studies + credibility layer.
   Fixes all five identified gaps while keeping the existing design system, tests and automation.
2. **Showcase-first.** One interactive technical centerpiece with a lean list behind it. Rejected:
   high maintenance, weak hiring evidence, and spectacle that does not match most of the work.
3. **Minimal index.** Single-column list plus résumé. Rejected: fastest, but under-sells Mailin,
   NowPill and Wishare and discards the visual craft already built.

## The curated lineup (live GitHub data, 2026-12-26)

Author commit counts from `/repos/ibro-3/{name}/commits?author=ibro-3` and `pushed_at`:

| Repo | Commits | Last push | Role in new site |
|---|---:|---|---|
| `nowpill` | 287 | 2026-12-25 | Deep case study #1 (lead) |
| `mailin` | 221 | 2026-12-04 | Deep case study #2 |
| `ytdlp` | 92 | 2026-12-21 | Compact case study |
| `ydj2` (Yellow Djibouti) | 37 | 2026-12-09 | Deep case study #3 |
| `wishare` | 33 | 2026-12-04 | Compact case study |
| `snarf` | 32 | 2026-12-14 | "Recent & active" index |
| `amux` | 24 | 2026-12-19 | "Recent & active" index |
| `material3-github-profile` | 9 | 2026-12-15 | "Recent & active" index (live generator + screenshot) |
| `neolink` | — | — | Compact case study, owner-supplied private/unpushed project |

`src/data/repos.generated.json` is stale by about three weeks; run `npm run sync` after updating
`curated.json` so `snarf` and `amux` enter the generated snapshot legitimately.

**Commit-count decision (builder call):** the counts above are a one-time editorial ranking signal
from `/repos/ibro-3/{name}/commits?author=ibro-3` on 2026-12-26, *not* a live synced field. Adding
per-repo commit calls to `scripts/sync-repos.mjs` would turn its single-request design into a
9+ request waterfall, risk GitHub rate limits in CI, and make `sync:check`'s byte-equality fail
as commits change. The "Recent & active" index therefore shows recency from the synced `pushed_at`
only, never frozen counts presented as live.

Verified facts available for case-study copy (from each repo's README and CI, no invention):
- **NowPill**: v0.70.0; local-first/offline Material 3 Expressive habit tracker; strict streaks,
  freeze tokens, reminders, heatmaps, spring progress ring, Routine Runner, CI workflow;
  two real screenshots in `public/img/`.
- **Mailin**: 0.1.0 release candidate, explicitly *not a finished release*; one shared Rust core,
  GTK 4/libadwaita on Linux and WinUI 3 on Windows; IMAP/SMTP, IDLE, CONDSTORE flag deltas,
  local SQLite cache, OS keyring only, STARTTLS tests, 10k/50k store benchmark, Windows
  cross-compile in CI.
- **YtDlp (YTDL)**: bundled `yt-dlp` + `ffmpeg`, 1000+ sites, host-native widget families
  (Material 3 / Cupertino / Fluent / GTK4-Adwaita), Riverpod + `go_router`, resumable queue
  surviving restart, 1 star.
- **Yellow Djibouti (`ydj2`)**: Next.js App Router + TypeScript replica of a French local business
  directory; 135 business pages, 155 static pages, ISR hourly, local public assets (no runtime
  hotlinking), live demo `https://ydj2.vercel.app`.
- **Wishare**: LAN-only Flutter P2P for Linux/Android/Windows; QR pairing with SRP-6a PAKE so the
  PIN is never sent over the network, direct HTTPS resumable chunks with SHA-256 verification,
  v0.5.0, real screenshot in `public/img/`.

## Case-study structure

Each featured section carries the same honest editorial spine, kept compact (roughly 60–80 words
outside UI/screenshot visuals, one section per screen to satisfy the taste gate):

- **Problem / why it exists** — one sentence, concrete.
- **Engineering decision** — 2–3 specific choices with evidence from the repo.
- **Verified result / status** — version, CI, benchmark, live link or commit count; explicit
  "work in progress" where applicable. Stack tags at the end, not in the headline.

Deep case studies get larger visuals and 3–4 decision points; compact case studies get one visual
and a condensed three-part block. All copy derives from the READMEs above; any number not in those
sources is omitted rather than guessed.

## Page structure

1. **Hero** — replace "software engineer for hire" and the repo-count lead with concrete
   positioning grounded in real stacks (Flutter/Dart, Rust desktop, React/Next.js) and what the
   work is (local-first apps, cross-platform desktop, full-stack services). Lead visual: NowPill's
   real two-phone showcase or the strongest current screenshot. One primary action + "See the work".
2. **Approach / About** — short bio, availability, engineering principles, real tool icons; keep
   the existing `word-highlight` moment.
3. **Deep case study: NowPill** — two phone screenshots, problem/decisions/result.
4. **Deep case study: Mailin** — architecture/stack visual, honest RC status, verified benchmark.
5. **Deep case study: Yellow Djibouti** — wide screenshot, full problem/decisions/result treatment.
6. **Compact case study: YtDlp** — host-native design + resumable queue story.
7. **Compact case study: Wishare** — screenshot + SRP-6a PAKE security story.
8. **Compact case study: NeoLink** — owner-supplied facts; until supplied, omit it from the built
   page entirely (no visible "coming soon" card, no invented copy). The standalone data channel
   exists so the entry can be added in one step once facts arrive.
9. **Recent & active** — compact list for `snarf`, `amux` and `material3-github-profile` with
   synced recency (`pushed_at`), plus "See all repositories on GitHub". Replaces the 10-card
   stack-panel grid; category filter/search dropped to avoid reintroducing empty panels.
10. **Contact** — existing accessible `mailto:` form plus a résumé link slot; remove the redundant
    footer CTA that just loops back to `#hire`.

## NeoLink data model

`mergeRepo` requires a live public GitHub repo, so a private/unpushed project cannot come through
`repos.generated.json`. Recommendation: keep the generated file purely GitHub-backed and add a
`standalone` curated-only list in `src/data/projects.ts`, sourced from a clearly marked section of
`src/data/curated.json` (or a sibling `src/data/standalone.json`), with explicit fields for title,
description, category, tags, links, status and optional screenshot. This leaves the sync contract,
`sync:check` and existing sync tests intact while rendering NeoLink alongside the other case
studies. Owner must supply: what NeoLink does, stack, repo/demo URL (or "private, no public link"),
status, and optional screenshot.

## Résumé

No résumé PDF exists in the repo. Leave a `resumeUrl: null` slot in `src/data/profile.ts` and
render no résumé link until a real file is supplied — no visible "on request" label and no broken
link. Ask the owner for the file before wiring it up.

**Availability and bio (builder call):** no location, employer, years-of-experience or availability
facts exist in the repo. Hero and About copy therefore describe only verifiable work (stacks,
shipping local-first/offline apps and full-stack systems, public GitHub activity) and keep
"Contact Me" as the primary action, matching the contact form and the taste gate's primary marker.
If the owner wants to advertise specific availability (roles, freelance, location), that is a copy
update before launch.

## What is left to the builder

- Exact component split and CSS edits within `src/components/` and `src/styles/` to preserve the
  existing design tokens, motion layer, accessibility and one-section-per-screen rhythm.
- Whether to present Mailin/YtDlp visuals as labelled stack panels or small honest architecture
  diagrams, chosen to pass the taste gate without fabricating UI.
- Unit/component test updates to match the new lineup.

## Verification

Run all of: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run sync:check`,
the taste-skill gate on `dist/index.html`, and visual checks at 1440 / 1024 / 768 / 390. Confirm
no new gate waivers and no accessibility regressions.
