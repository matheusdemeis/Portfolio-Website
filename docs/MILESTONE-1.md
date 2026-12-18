# Milestone 1 — Snowboarding proof of concept

Completed 2026-12-17 on `off-piste`. This is the existing portfolio repository; production, hosting, and the custom domain were not modified or deployed. The user confirmed retention of Vite and the existing static deployment setup.

## Implemented functionality

- Full-viewport, client-only 3D experience opened explicitly from the HTML homepage.
- Deterministic snowy terrain with a flat launch area, continuous downhill grade, one jump ramp, flat runout, trees, and visible/enforced boundaries.
- Shared terrain vertices/indices for rendering and Rapier collision; exact triangle sampling for movement and camera queries.
- Primitive snowboarder with a visible board, gravity-driven acceleration, momentum-based carving, limited pushing, slowing, braking, jumping, stable landing, and reliable reset.
- Fixed 60 Hz simulation with bounded catch-up and interpolated rendering; damped elevated follow camera with terrain/sightline clearance.
- HTML speed/control HUD, pause, reset, portfolio exit, and a development-only collision-debug toggle.
- Focus-scoped keyboard input, blur/visibility input clearing, loading state, startup watchdog, unsupported-WebGL fallback, and context-loss recovery.

No new project pages, resort locations, portfolio integration, databases, multiplayer, trick system, achievements, lifts, audio, or detailed art assets were added. Existing Phase 0 project placeholders remain intact.

## Architecture decisions

Vite was retained to preserve the existing static route/build contract. The compatible Phase 0 React/Three/Fiber/Drei/Rapier/Zustand versions were reused without adding dependencies or changing the lockfile.

A custom arcade movement model combined with Rapier swept character collisions was selected over a force-driven rigid snowboard body. This makes carving, braking, maximum speed, and jump behavior directly tunable while avoiding solver-driven tipping and rebound. A separate interpolated rider mesh keeps the camera and presentation smooth at different render rates.

Runtime state is separate from React. Zustand publishes HUD snapshots at 10 Hz and synchronizes immediately on pause/reset. The controller is disposed before the parent physics world; exit and re-entry are regression-tested. The complete structure and lifecycle reasoning are in [ARCHITECTURE.md](ARCHITECTURE.md).

## Verification

| Check | Result |
| --- | --- |
| Clean lockfile installation | Pass; existing compatible versions retained; npm reported zero known vulnerabilities at installation |
| Lint | Pass, zero warnings |
| Strict application, config, and QA TypeScript checks | Pass |
| Stack compatibility bundle | Pass |
| Production build | Pass; original static output contract retained |
| Unit/integration tests | 9 passed, including actual Rapier descent, ramp flight, landing, obstacle separation, and boundary confinement |
| HTML browser tests | 12 passed across Chromium, Firefox, and WebKit |
| WebGL browser acceptance | 4 passed in Chromium/installed Chrome: controls/lifecycle, HUD/accessibility, context loss, unsupported WebGL |
| Other-engine WebGL tests | 8 intentionally skipped; no WebGL gameplay certification claimed for Firefox/WebKit |
| Development browser check | Both carving directions verified using position telemetry; Debug on/off and active-play Reset clicks verified; no page errors |
| Local rendering spot-check | 181 animation frames over approximately 3 seconds; median and 95th-percentile interval approximately 16.7 ms, around 60 fps |
| Preservation | All 34 Phase 0 asset/config/environment checksums still match; original content and lockfile unchanged; `main`/`origin/main` remain `19a1106` |
| Git hygiene | Small commits on `off-piste`; no push, production merge, deployment, or remote/domain changes |

Verification used Node 22.24.0 and local desktop Chrome for WebGL. The rendering sample is a short headless-browser observation on this machine, with collider debug rendering active; it is not a GPU benchmark or a guarantee for other laptops. Existing HTML routes remain accessible without JavaScript. Browser traces and local screenshots are ignored artifacts, not application assets.

The tests exposed and helped resolve two lifecycle/UI issues: controller cleanup after the physics world had been freed, and buttons shifting during focus-triggered pause. Cleanup ordering is now explicit, and the control row keeps its layout when paused. The collision tests allow valid deflection around a cylindrical trunk while asserting no penetration and no accumulated blocked momentum.

## Running locally

Use Node 22 or 24 within the existing `package.json` engine range.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the local address, choose **Enter the mountain**, then **Start descent**. W/Up pushes off; A/D or Left/Right carves; S/Down slows; Shift brakes; Space jumps; R resets; Escape pauses. A keyboard is required.

```sh
npm run check
npm test
```

`npm test` runs unit tests and the browser suite. Build first because browser tests inspect `dist/`. Install Playwright browsers if needed. If the bundled browser lacks working WebGL, select an installed Chrome executable through `CHROME_PATH`; for example on macOS:

```sh
CHROME_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' npm test
```

## Known limitations

- This is a single-run arcade prototype with a capsule collision proxy. No reverse riding, touch/gamepad controls, tricks, or articulated board simulation.
- The initial HTML JavaScript remains about 202 kB raw / 67 kB gzip. Entering the mountain loads approximately 2.94 MB raw / 1.01 MB gzip of game/engine/physics code. Vite’s large-chunk warning remains visible; broader loading optimization belongs to later performance work.
- Drei’s pre-existing deprecated `three-mesh-bvh` transitive dependency remains; BVH helpers are not used here. No override suppresses the warning.
- WebGL gameplay validation currently covers local Chrome, not every browser/device. The HUD fitting a narrow screen does not mean touch gameplay is supported.
- Invalid/lost graphics contexts provide a portfolio exit. Retry by returning to the homepage and entering again. Slow or failed physics initialization times out after 30 seconds.
- Visuals are intentionally simple, and the camera uses one fixed downhill orientation. Accessibility and motion-comfort evaluation across real devices is not complete.
- Original hosting dashboard settings were neither accessed nor changed; review them before any future publishing action.

## Recommended tuning and Milestone 2

Start with steering response and grip, then gravity/drag, braking, jump speed, and camera distance/look-ahead. Current values and their effects are listed in [GAMEPLAY.md](GAMEPLAY.md) and centralized in `src/game/config.ts`.

For Milestone 2, expand mountain composition and run readability, establish device/memory/draw-call budgets, and verify camera clearance and collision continuity on a larger environment. Reuse the tested controller and shared terrain geometry. Stop here until the user requests that milestone.
