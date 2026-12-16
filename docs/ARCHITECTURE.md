# OFF-PISTE architecture

## Existing system and decision

The original repository is a React 18 application using React Router 7, Vite 4, strict TypeScript, and Tailwind CSS 3. It prerenders the homepage and three project pages with `react-dom/server`; the host serves static files. There is no Next.js application. The empty, untracked `portfolio-next/` directories contained no implementation.

**Retain React/Vite and the existing static deployment contract.** Browser-based Three.js/R3F does not require a Next.js migration. App Router would replace routing, prerendering, and build output without meeting a current server requirement. Reconsider Next.js only if future requirements justify it; such a migration must still retain this repository and hosting project.

Vite 4’s configuration declarations failed against the existing Node typings (`FSWatcher.ref/unref`). Updating Vite to 8.4.4 and its React plugin to 6.3.1 fixes that failure. React, React Router, Tailwind, TypeScript, the output directory, and hosting route table stay in their existing families. Compatible security patches were applied after concrete npm audit findings.

## Current structure

```text
src/
  App.tsx                    route composition and accessible document shell
  main.tsx                   browser bootstrap and prerender hydration
  entry-prerender.tsx         static HTML rendering entry
  index.css                  small Tailwind foundation; legacy design removed
  components/RouteEffects.tsx  metadata and keyboard-focus management
  pages/
    Foundation.tsx           development landing page
    ProjectPlaceholder.tsx   keeps existing project URLs available
    NotFound.tsx             accessible missing-page view
  content/
    portfolio.ts             typed profile, experience, education, skills, projects
    types.ts                 content-only interfaces
    profile.json             introduction, biography, location, résumé reference
    legacyDocuments.json     original rendered narratives and semantic structure
    projects.ts              existing project records, unchanged claims
    experience.ts            original professional/education records
    *CaseStudy.ts            original journeys, decisions, architecture copy
    featuredProjects.ts      existing editorial descriptions and ordering
    socialLinks.ts           GitHub, LinkedIn, résumé
    assets.ts                local image and Cloudinary references
    imageSources.json        original dimensions and responsive image variants
    seo.json                 original route metadata
  lib/seo.ts                 canonical and social metadata helper
public/                      original icons, images, and redirect configuration
scripts/                     prerender, static preview, image utility, stack check
tests/                       route/browser smoke tests; compile-only stack fixture
docs/                        project documentation
```

Private recovery artifacts live in ignored `.local-backups/`. Historical ignored reports and QA output were left intact and additionally archived. They are not application dependencies.

## Compatibility selection

Package metadata and primary documentation were checked before installation. Exact versions for the new 3D stack are intentional, not `latest` aliases.

| Package | Selected version | Compatibility |
| --- | --- | --- |
| React / React DOM | 18.3.1 resolved | Existing major retained |
| Three.js / @types/three | 0.170.0 / 0.170.0 | Matching runtime/type revision; within all renderer/helper/physics peers |
| @react-three/fiber | 8.18.0 | React >=18 <19; Three >=0.133 |
| @react-three/drei | 9.122.0 | React 18; Fiber 8; Three >=0.137 |
| @react-three/rapier | 1.5.0 | React >=18; Fiber >=8.9; Three >=0.139 |
| Zustand | 5.1.0 | React >=18 |
| Vite / React plugin | 8.4.4 / 6.3.1 | Plugin targets Vite 8; Node ^20.19 or >=22.12 |
| TypeScript / Tailwind | 5.9.3 / 3.4.18 resolved | Existing compiler and CSS families retained |

The repository’s stricter Node range remains unchanged: `>=22.13.0 <23 || >=24 <25`; `.nvmrc` remains `22`. The host initially used Node 23, so verification used a private Node 22 installation without changing system Node.

[React Three Fiber documentation](https://r3f.docs.pmnd.rs/getting-started/introduction) pairs Fiber 8 with React 18 and Fiber 9 with React 19. [Rapier’s compatibility guidance](https://github.com/pmndrs/react-three-rapier#readme) likewise distinguishes the React 18/Fiber 8 generation from the React 19 generation. React 19, Fiber 9, Drei 10, and Rapier 2 must be considered together in any later upgrade.

`tests/stack-compatibility.tsx` checks the shared TypeScript/JSX API. `npm run check:stack` verifies browser bundling without writing an artifact or mounting a scene. The foundation imports none of the 3D libraries. Drei 9 retains a deprecated `three-mesh-bvh@0.7.8` dependency; no peer override conceals this warning. Avoid relying on that helper until evaluated in Milestone 1. The selected graph passes strict QA declarations and bundle checks, but runtime WebGL, performance, and physics remain untested at this phase.

## Future boundaries (not implemented)

- `experience/`: a lazily loaded browser entry, canvas lifecycle, loading/error handling, and quality selection. Keep it out of `entry-prerender.tsx` execution.
- `game/`: controller input, simulation configuration, reset/spawn behavior, and physics interaction. Keep rapidly changing values in refs/physics bodies and use a fixed simulation step.
- `world/`: terrain, resort locations, render assets, and simplified colliders.
- `state/`: Zustand for coarse UI state such as pause, selected location, preferences, and quality; no per-frame position publishing.
- `content/` and DOM views: shared factual data, accessible navigation, deep links, and no-WebGL access.

Do not create these folders until the corresponding work begins. Use regular DOM controls for portfolio details and essential actions. Future input must release on blur/pause, respect focused UI, and avoid keyboard traps. Bound timestep catch-up, asset memory, and device pixel ratio as part of real-device testing.

## Deployment boundary

`npm run build` continues to emit static `dist/`, with a temporary `dist-ssr/` removed after prerendering. Existing `/projects/VibePlay`, `/projects/tandem`, and `/projects/InsurFlow` casing stays exact. `/projects` redirects home; missing paths return the existing noindex 404 behavior. Canonical host stays `https://www.matheusdemeis.com`.

`vercel.json`, `public/_redirects`, `.nvmrc`, `.env.example`, and the local `.env` remain unchanged. No new workflows, webhooks, deployment projects, analytics, or secrets are introduced. The Vercel dashboard’s framework/build overrides, production branch, and preview rules were not inspected; do so before publishing. Do not assume pushing this branch is deployment-free.
