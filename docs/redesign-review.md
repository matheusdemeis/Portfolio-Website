# Portfolio redesign review

Implemented in the existing React, TypeScript, Vite, and Tailwind app. Nothing has been pushed or deployed.

The homepage now contains a compact personal introduction, three equally weighted projects (Tandem, InsurFlow, VibePlay), and a combined About, experience, education, and contact area. Warm off-white, near-black text, an olive accent, and a serif introduction replace the dark presentation. Project thumbnails use the existing optimized screenshots, responsive image sources, reserved dimensions, and lazy loading below the first project.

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
- All 120 browser tests pass across Chromium, Firefox, and WebKit at widths from 320px to 1440px. Coverage includes accessibility scans, images, keyboard navigation, route history, metadata, JavaScript-disabled rendering, fallback images, reduced motion, and enlarged text.
- Visually reviewed the homepage in light and dark mode on desktop and mobile, including the new monogram, and the case-study presentation.
- Theme tests cover system preferences, explicit overrides, navigation, reload persistence, unavailable storage, keyboard operation, and dark-mode accessibility on every project route.

Validation used an isolated Node 22 runtime and restored dependencies from the unchanged lockfile, since the initial local installation did not match it. The Node configuration now uses `skipLibCheck`, matching the application configuration, to avoid a pre-existing Vite 4 / Node 22 declaration mismatch (`FSWatcher.ref` and `unref`). Application and configuration source files remain type checked.

## Follow-up refinements

The repeated professional links were removed from About; the introductory links remain. A keyboard-accessible sun/moon control switches the entire site between light and warm charcoal themes. It follows the system preference until a visitor chooses a theme, then saves that choice locally. The preference is applied before first paint and synchronized across tabs.

A custom SVG MD monogram replaces the header wordmark, with matching SVG/PNG browser icons and an Apple touch icon. Original favicon assets remain in the repository. Regenerate the new icon variants with `node scripts/generate-brand-icons.mjs` after editing `public/monogram.svg`.

Changes are committed locally in focused commits for the original redesign, TypeScript compatibility, duplicate-link removal, dark mode, the monogram, and review artifacts. Nothing has been pushed or deployed.
