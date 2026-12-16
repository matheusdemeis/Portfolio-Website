# OFF-PISTE

Matheus Demeis’s interactive 3D snowboarding portfolio, developed in the existing [Portfolio-Website repository](https://github.com/MatheusDemeis/Portfolio-Website). Inspired by Bruno Simon’s philosophy of playful exploration, with an original mountain setting and interaction design.

**Phase 0 is the repository foundation.** There is no snowboard controller, terrain, physics scene, or gameplay yet. Development is on `off-piste`; the original portfolio remains on `main` and at [matheusdemeis.com](https://matheusdemeis.com).

## Local development

Use Node 22 (`.nvmrc`; minimum 22.13) or supported Node 24. Node 23 is outside this repository’s engine range.

```sh
nvm use
npm ci
npm run dev -- --host 127.0.0.1
```

No environment variables are required for the foundation. The original ignored `.env` and tracked `.env.example` are preserved. Never commit secrets; `VITE_` variables are public browser values.

```sh
npm run check         # lint, all TypeScript checks, 3D bundle check, static build
npm run preview       # inspect dist at http://127.0.0.1:4173
npm test              # Chromium, Firefox, WebKit; build first
```

Install test browsers if needed with `npx playwright install`. `CHROME_PATH` optionally selects an existing Chrome executable. `npm run images` retains the original lossless image-generation workflow; it intentionally rewrites generated assets.

## Stack and deployment

React 18, strict TypeScript, Vite 8, Tailwind CSS 3, Three.js, React Three Fiber 8, Drei 9, Rapier 1, and Zustand 5. The 3D packages are installed and checked but not loaded by the foundation page.

Vite is retained because the existing static app and deployment suit this experience. Next.js App Router would require a framework migration without a present server-rendering or backend requirement. See [the architecture decision](docs/ARCHITECTURE.md).

The build still produces `dist/index.html`, three existing project pages, `404.html`, `robots.txt`, and `sitemap.xml`. `vercel.json`, `public/_redirects`, canonical URLs, the GitHub remote, and environment files retain their original settings. Do not deploy this development placeholder or change the domain. No pushes, deployments, or production merges were performed in Phase 0.

## Project guide

- [Roadmap and milestone acceptance](docs/ROADMAP.md)
- [Architecture and dependency compatibility](docs/ARCHITECTURE.md)
- [Gameplay direction — planned only](docs/GAMEPLAY.md)
- [Content inventory and factual boundaries](docs/CONTENT.md)
- [Phase 0 audit, verification, and recovery](docs/PHASE-0-AUDIT.md)
- [Agent working instructions](AGENTS.md)

## Recovery

The annotated tag `portfolio-before-off-piste-2026-12-16` points to the original commit `19a1106ffd9c7fc9b098cf511bb8d7f96de4146c`. All original branches and history remain intact.

To inspect or restore the old application without changing production, first commit or otherwise preserve your current work, then create a local recovery branch:

```sh
git switch -c portfolio-recovery portfolio-before-off-piste-2026-12-16
npm ci
npm run build
```

Return with `git switch off-piste`. The original Vite 4 configuration type check has a known failure; its application build succeeds. Restoring the original source also restores that pre-existing limitation.

A verified complete-history bundle is stored locally at `.local-backups/portfolio-before-off-piste-2026-12-16.bundle`. The same private directory holds the original built HTML, a local-files archive, checksums, and the temporary Node 22 toolchain used for verification. The archive contains the original local environment file: keep it private. These backups and the new branch/tag have **not** been uploaded; local backups do not protect against loss of this machine.
