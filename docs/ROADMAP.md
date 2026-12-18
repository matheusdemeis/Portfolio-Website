# OFF-PISTE roadmap

Build an original, playful mountain portfolio where exploration reveals Matheus Demeis’s work. The portfolio remains useful to visitors who cannot or do not want to play. Bruno Simon’s creative philosophy is inspiration, not a source of copied code, assets, or level design.

| Milestone | Scope | Exit criteria | Status |
| --- | --- | --- | --- |
| 0. Existing repository preparation | Audit, backups, content extraction, cleanup, compatible stack, documentation | Recoverable original; clean branch; working local app; lint, types, build, route checks; infrastructure preserved | Complete |
| 1. Snowboarding proof of concept | Minimal slope, rider/controller prototype, input, follow camera, reset | Controllable descent and steering; stable collision and reset; frame-rate independence; keyboard controls; no required external assets | Complete |
| 2. Mountain environment | Expand the prototype into a coherent mountain: runs, terrain composition, spawn areas, visibility, performance budgets | Traversable mountain; reliable collisions; measured loading/rendering budgets | Awaiting instruction |
| 3. Resort and interactive locations | Resort layout, clear landmarks, discovery and interaction prompts | Locations are findable, reachable, and operable using keyboard; content mapping agreed | Planned |
| 4. Portfolio content integration | Typed content in locations and accessible DOM views; project deep links | Verified narratives and attribution; all existing routes/content reachable; résumé/contact links intact | Planned |
| 5. Gameplay features | Selected progression, challenges, tricks, collectibles, or other approved mechanics | Features support exploration and can be bypassed; reliable pause/reset; no content locked behind skill | Planned |
| 6. Visual and audio polish | Original art direction, lighting, snow effects, animation, sound | Responsive quality tiers; reduced motion; explicit audio consent/mute; asset provenance and licenses | Planned |
| 7. Production readiness | Accessibility, mobile/fallback UX, device performance, SEO, deployment rehearsal | All checks pass; production configuration verified; rollback tested; explicit release authorization | Planned |

Milestone 1 implements only a small generated run: a flat launch pad, continuous descent, one ramp, trees, boundaries, and a stopping area. Movement, carving, braking, jumping, reset, a terrain-aware follow camera, and the HTML HUD are in place. See [Milestone 1 verification](MILESTONE-1.md).

Milestone 2 should expand terrain composition and route readability using the proven controller. Establish rendering and memory budgets before increasing scenery density; keep render and collision geometry aligned. Recheck slope transitions, camera clearance, and recovery points on the expanded terrain. Resort locations, portfolio integration, tricks, progression, and audio remain later work.

Before any eventual release, inspect the existing Vercel project’s production branch, build/output settings, environment scopes, previews, and domain mapping. Keep the same repository and hosting project. Phase 0 did not access or alter those dashboard settings.
