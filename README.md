# OFF-PISTE

Matheus Demeis’s interactive 3D snowboarding portfolio, developed in the existing [Portfolio-Website repository](https://github.com/MatheusDemeis/Portfolio-Website). Inspired by Bruno Simon’s philosophy of playful exploration, with an original mountain setting and interaction design.

**Milestone 1 is the snowboarding proof of concept.** A deterministic snowy run, arcade controller, jump ramp, follow camera, and HTML HUD are implemented. No later milestone features are included. Development is on `off-piste`; the original portfolio remains on `main` and at [matheusdemeis.com](https://matheusdemeis.com).

## Local development

Use Node 22 (`.nvmrc`; minimum 22.13) or supported Node 24. Node 23 is outside this repository’s engine range.

```sh
nvm use
npm ci
npm run dev -- --host 127.0.0.1
```

Open the local homepage, choose **Enter the mountain**, then **Start descent**. Use a desktop browser with WebGL 2 and a keyboard. W/↑ pushes, A/D or ←/→ carves, S/↓ slows, Shift brakes, Space jumps, R resets, and Escape pauses. Tab remains available for HTML controls; leaving the game surface or window pauses movement.

No environment variables are required for the prototype. The original ignored `.env` and tracked `.env.example` are preserved. Never commit secrets; `VITE_` variables are public browser values.

```sh
npm run check         # lint, all TypeScript checks, 3D bundle check, static build
npm run preview       # inspect dist at http://127.0.0.1:4173
npm run test:unit     # deterministic calculations, state, and real Rapier collisions
npm test              # unit tests + browser tests; build first
```

Install test browsers if needed with `npx playwright install`. HTML route tests cover Chromium, Firefox, and WebKit; the WebGL acceptance suite targets Chromium. A working WebGL-capable browser is required for those tests. `CHROME_PATH` optionally selects an existing Chrome executable. `npm run images` retains the original lossless image-generation workflow; it intentionally rewrites generated assets.

## Stack and deployment

React 18, strict TypeScript, Vite 8, Tailwind CSS 3, Three.js, React Three Fiber 8, Drei 9, Rapier 1, and Zustand 5. The 3D packages load only after entering the mountain. Physics runs at a fixed 60 Hz; the rider is visually interpolated, and the HUD updates at 10 Hz. No external art assets, backend services, or new dependencies were needed for Milestone 1.

Vite is retained because the existing static app and deployment suit this experience. Next.js App Router would require a framework migration without a present server-rendering or backend requirement. See [the architecture decision](docs/ARCHITECTURE.md).

The build still produces `dist/index.html`, three existing project pages, `404.html`, `robots.txt`, and `sitemap.xml`. `vercel.json`, `public/_redirects`, canonical URLs, the GitHub remote, and environment files retain their original settings. Do not deploy this development prototype or change the domain. No pushes, deployments, or production merges were performed for Phase 0 or Milestone 1.

## Project guide

- [Roadmap and milestone acceptance](docs/ROADMAP.md)
- [Architecture and dependency compatibility](docs/ARCHITECTURE.md)
- [Controls, physics parameters, and gameplay limitations](docs/GAMEPLAY.md)
- [Content inventory and factual boundaries](docs/CONTENT.md)
- [Milestone 1 implementation and verification](docs/MILESTONE-1.md)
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
