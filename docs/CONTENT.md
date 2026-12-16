# Preserved portfolio content

Source: original commit `19a1106ffd9c7fc9b098cf511bb8d7f96de4146c`, protected by `portfolio-before-off-piste-2026-12-16`. No professional claims were rewritten during extraction.

| Content | Location | Notes |
| --- | --- | --- |
| Introduction, biography, location, professional title | `src/content/profile.json` | Extracted from original rendered Hero/About/Contact text |
| Professional experience | `experience.ts`, exposed by `portfolio.ts` | Vero Ventures, January–May 2026, British Columbia, Canada; original wording retained |
| Education | `experience.ts`, exposed separately by `portfolio.ts` | BCIT Full-Stack Web Development Diploma; 2024–2026 record retained |
| Projects and original case-study data | `projects.ts`, `*CaseStudy.ts`, `featuredProjects.ts` | Tandem, InsurFlow, VibePlay; original identifiers, links, team attribution, timelines, descriptions preserved |
| Complete rendered narratives | `legacyDocuments.json` | Four semantic document trees with source route and commit, text, links, image attributes, and headings |
| Technical vocabulary | `portfolio.technicalSkills` | Deduplicated original experience/stack/featured technology fields; no new proficiency claims |
| GitHub, LinkedIn, résumé | `socialLinks.ts`, `profile.resume` | Original destinations preserved; résumé is a Google Drive link, with no local PDF in the source |
| Email | `profile.email` | `null`: no address found; do not invent one |
| Images and branding | `public/`, `assets.ts`, `imageSources.json` | All 29 tracked public files preserved byte-for-byte, including redirects |
| SEO and social sharing | `seo.json`, `lib/seo.ts`, `scripts/prerender.mjs` | Existing canonical origin, four metadata entries, sharing images, Person JSON-LD, sitemap, robots |

The typed entry point is `src/content/portfolio.ts`; interfaces live in `src/content/types.ts`. The content layer imports no React, browser APIs, or game engine code. The legacy document tree is structured preservation data, not trusted HTML to insert with `innerHTML`.

## Narrative fidelity

`legacyDocuments.json` was extracted from a fresh build of the original application before cleanup. Each route’s main-content text was compared verbatim with the saved original HTML, excluding decorative SVG icons. Presentation classes, animation, and icon markup were removed from the content representation. Original JSX remains in the Git backup. The profile’s prose was normalized only for rendered whitespace.

Preserve the distinction between older project summaries and later rendered case studies. For example, the older Tandem data describes review before saving; the detailed rendered narrative explicitly says that voice intake currently saves before review. The detailed VibePlay narrative qualifies live Spotify acceptance and uses mocked test results; InsurFlow distinguishes team implementation from individual authorship and newer consumer demos from the earlier advisor workflow. Both source versions remain available; do not silently merge them into stronger claims. Review these distinctions when composing the Milestone 4 presentation.

The existing `*CaseStudy.ts` arrays retain their source comments; some refer to historical ignored reports. Those reports remain locally in `docs/portfolio-phase-*-report.md` and the private recovery archive, not in the public application. No new verification of the external projects’ functionality is claimed.

## Asset inventory and limitations

Seven original local project PNGs cover Tandem overview/upload, InsurFlow intake/scenarios, and VibePlay previous/development/mobile views. Their lossless WebP variants, the sharing card, and the three icons remain unchanged. Original Cloudinary references for project logos and screenshots also remain in `assets.ts`; no remote asset was replaced with a fabricated image.

The Git backup protects local files and external URLs, not the bytes served by Google Drive, Cloudinary, or project sites. No local résumé PDF or externally hosted logo archive has been created. Future asset additions should record source, license, dimensions, and intended use. Use the existing `npm run images` utility when intentionally regenerating image variants.
