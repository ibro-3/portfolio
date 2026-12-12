# ibro-3 Portfolio (React)

Vite + React + TypeScript rebuild of the legacy static portfolio
(preserved as `legacy-static.html` until the React site is deployed).

Project content is curated in `src/data/curated.json` and refreshed weekly
from the GitHub API into `src/data/repos.generated.json` by
`scripts/sync-repos.mjs`. **Edit curated copy only — never edit the
generated file by hand.** Private, forked, archived, and non-`ibro-3`
repos are excluded by the sync script.

## Run

```bash
npm install
npm run sync   # refresh src/data/repos.generated.json from GitHub
npm run dev
```

## Verify

```bash
npm test            # Vitest (unit, component, sync-script, CSS guards)
npm run typecheck
npm run lint
npm run build       # tsc + Vite production build into dist/
npm run sync:check  # fail if committed data differs from a fresh sync
```

## Deploy (GitHub Pages)

1. Create the repo `ibro-3/ibro-3.github.io` (user site) and push `main`.
2. In repo Settings → Pages, set the source to **GitHub Actions**.
3. Push — `.github/workflows/deploy.yml` builds and deploys.
   `vite.config.ts` uses `base: "./"`, so the same build also works as a
   project page.

`.github/workflows/sync-repos.yml` runs every Monday 06:00 UTC, refreshes
the generated data, and commits if it changed (which triggers a deploy).

## Before launch

- After the live site is verified, delete the legacy static files
  (`legacy-static.html`, `assets/`, `shots/`).
