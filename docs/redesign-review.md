# Portfolio redesign review

Implemented in the existing React, TypeScript, Vite, and Tailwind app. Nothing has been pushed or deployed.

The homepage now contains a compact personal introduction, three equally weighted projects (Tandem, InsurFlow, VibePlay), and a combined About, experience, education, and contact area. Warm off-white, near-black text, an olive accent, and a serif introduction replace the dark presentation. Homepage projects are text-only, with a name, short description, and exploration link. Existing optimized screenshots remain on the detailed project pages.

All three case-study routes and their detailed content remain available. Their palette matches the homepage. Domain, deployment configuration, external link destinations, original assets, and SEO metadata are preserved. The separate Contact component was removed after its content was consolidated into About. No dependencies were added or changed.

## Review

- Desktop: [Homepage at 1440px](screenshots/redesign/home-1440.png)
- Mobile: [Homepage at 390px](screenshots/redesign/home-390.png)
- Dark mode: [Desktop](screenshots/redesign/home-dark-1440.png) · [Mobile](screenshots/redesign/home-dark-390.png)
- Case-study screenshots at both sizes are in `screenshots/redesign/`.
- Run `npm run dev` to review interactively, or `npm run build && npm run preview` to review prerendered production output locally.

## Validation

- ESLint, application TypeScript, configuration TypeScript, and QA TypeScript checks pass.
- Production build passes, including prerendered project routes, sitemap, robots.txt, and the 404 page.
- The full redesign validation passed all 120 browser tests across Chromium, Firefox, and WebKit at widths from 320px to 1440px. Coverage includes accessibility scans, images, keyboard navigation, route history, metadata, JavaScript-disabled rendering, fallback images, reduced motion, and enlarged text.
- Visually reviewed the homepage in light and dark mode on desktop and mobile, including the new monogram, and the case-study presentation.
- Theme tests cover system preferences, explicit overrides, navigation, reload persistence, unavailable storage, keyboard operation, and dark-mode accessibility on every project route.

Validation used an isolated Node 22 runtime and restored dependencies from the unchanged lockfile, since the initial local installation did not match it. The Node configuration now uses `skipLibCheck`, matching the application configuration, to avoid a pre-existing Vite 4 / Node 22 declaration mismatch (`FSWatcher.ref` and `unref`). Application and configuration source files remain type checked.

## Follow-up refinements

The repeated professional links were removed from About; the introductory links remain. A keyboard-accessible sun/moon control switches the entire site between light and warm charcoal themes. It follows the system preference until a visitor chooses a theme, then saves that choice locally. The preference is applied before first paint and synchronized across tabs.

A custom SVG MD monogram replaces the header wordmark, with matching SVG/PNG browser icons and an Apple touch icon. Original favicon assets remain in the repository. Regenerate the new icon variants with `node scripts/generate-brand-icons.mjs` after editing `public/monogram.svg`.

Changes are committed locally in focused commits for the original redesign, TypeScript compatibility, duplicate-link removal, dark mode, the monogram, and review artifacts. Nothing has been pushed or deployed.

The latest refinement removes project images from the homepage, keeping three balanced text columns on desktop and a compact divided list on mobile. Project screenshots and their assets remain available in the case studies.

For the text-only homepage refinement, lint, application type checking, and the production build pass. All 12 targeted Chromium checks pass, covering six homepage widths, navigation, image fallbacks on project pages, enlarged text, theme persistence, and accessibility in both themes. Desktop and mobile review screenshots have been refreshed.

## InsurFlow content refinement

Updated the homepage summary, project data, case-study narrative, and SEO description using the supplied product information. The copy now positions InsurFlow as Canadian life insurance decision support and workflow automation, covering intake, interactive coverage modeling, product suitability, actuarial assumptions, documentation previews, and application guidance. Existing personal contributions, team attribution, stack, routes, screenshots, and styling are preserved. Demonstrated implementation remains distinct from planned live provider integrations.

Lint, application type checking, and the production build pass. All 12 targeted Chromium checks pass, including InsurFlow at six viewport widths, prerendered metadata, navigation, and light/dark accessibility. Reviewed the updated case-study presentation and refreshed the affected screenshots.

The MD monogram was refined into one continuous path with a shared central stem, equal-width letter sections, and consistent rounded joins. Browser icons and homepage screenshots were regenerated. The production build and four targeted desktop/mobile light/dark browser checks pass; the header and icon were visually reviewed.
