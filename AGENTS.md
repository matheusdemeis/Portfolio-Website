# OFF-PISTE working instructions

Work in this existing repository. Preserve its GitHub remote, history, production branch, Vercel configuration, custom domain, environment files, and genuine portfolio assets. Never force-push, delete production branches, overwrite unrelated work, or print secret values.

Phase 0 is complete. Wait for the user’s instruction before starting Milestone 1. Read `docs/ROADMAP.md`, `docs/ARCHITECTURE.md`, `docs/GAMEPLAY.md`, and `docs/CONTENT.md` before implementing a milestone. Do not infer permission to deploy, publish, merge into production, or change hosting settings from a local implementation task. Inspect deployment behavior before any future branch push; preview behavior has not been verified in the hosting dashboard.

Use `off-piste` for development and meaningful commits for completed units of work. Check status first and preserve existing edits. The original portfolio is tagged `portfolio-before-off-piste-2026-12-16`. `.local-backups/` is private and must remain ignored.

Keep TypeScript strict. Keep content independent of React, browser APIs, Three.js, and game state. Preserve existing factual wording and project slugs. The legacy rendered narratives include material qualifications missing from some older summaries; consult both before publishing a revised case study. Never invent experience, contact details, metrics, project ownership, or résumé contents.

Retain Vite and the static output contract unless a concrete requirement justifies migration. Do not add empty architecture layers or speculative gameplay. Future 3D code must be loaded at a browser-only boundary; prerendering must continue to work without WebGL. Keep usable HTML navigation and portfolio access outside the canvas. Do not put frame-by-frame simulation values in React/Zustand state.

Use Node 22 or 24 within `package.json` engines. Run `npm ci`, then `npm run check`, and `npm test` for application or routing changes. Rebuild before testing the static preview. For a focused edit, use the relevant subset of checks; do not rerun unrelated expensive checks without reason. Keep the 3D compatibility fixture out of the application bundle. Avoid `--force` or `--legacy-peer-deps` to hide incompatible packages.

Never expose environment values in logs or docs. `VITE_` variables are public. Preserve the existing résumé URL and remote asset references; external content is not guaranteed by a Git backup.
