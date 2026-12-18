# OFF-PISTE architecture

## Framework and deployment boundary

Vite remains the approved framework for this existing React 18 repository. The Milestone 1 brief’s Next.js suggestion was reviewed against the existing static deployment, and Vite retention was explicitly selected. The browser game requires no new server, database, framework migration, repository, or hosting project.

The Phase 0 static contract remains: React Router routes, prerendered HTML in `dist/`, exact-case project URLs, noindex 404, sitemap, robots, canonical/social metadata, and the original Vercel route table. `main`, the GitHub remote, public assets, environment files, and domain configuration are unchanged. No deployment or push is part of this milestone.

## Module structure

```text
src/
  App.tsx, main.tsx, entry-prerender.tsx   existing shell, routes, hydration, static render
  pages/Foundation.tsx                  portfolio entry; lazy game launch/exit
  pages/ProjectPlaceholder.tsx           pre-existing Phase 0 project URLs
  pages/NotFound.tsx                     existing fallback route
  experience/
    GameExperience.tsx                  Canvas, error boundary, loading watchdog, input scope
    GameScene.tsx                       scene composition, lighting, physics provider
    GameHud.tsx                         accessible HTML controls and throttled telemetry
    game.css                            restrained alpine HUD styling
  game/
    config.ts                           shared gameplay/physics/camera constants
    movement.ts                         allocation-light speed, steering, and jump calculations
    controller.ts                       Rapier swept-capsule collision integration
    input.ts                            key state, jump edges, focus/visibility handling
    runtime.ts                          mutable engine instance per mounted experience
    PhysicsDriver.tsx                   bounded fixed-step loop and render interpolation
    Player.tsx                          primitive rider/board presentation
    FollowCamera.tsx                    damped camera and terrain/sightline clearance
  world/
    terrain.ts                          seeded geometry and exact triangle sampling
    TerrainMesh.tsx                     shared render mesh / fixed Rapier trimesh
    Scenery.tsx                         placeholder trees, boundary ropes/colliders, markers
  state/gameState.ts                     Zustand session state and HUD snapshots
  content/                              original typed facts, narratives, assets, metadata
  lib/seo.ts, components/RouteEffects.tsx existing metadata and navigation helpers
scripts/                                static build/preview, images, compatibility check
tests/unit/                             terrain, motion, input, state, real Rapier collisions
tests/gameplay.spec.ts                   Chromium gameplay, lifecycle, accessibility, fallback
tests/foundation.spec.ts                 preserved HTML routes across three browsers
```

The content layer remains independent of React and game code. No new project pages or portfolio locations were built. Original content preservation and source qualifications are documented in [CONTENT.md](CONTENT.md).

## Loading and lifecycle

The default HTML page contains no canvas. Clicking **Enter the mountain** loads the game through `React.lazy` and `Suspense`; the prerender path never executes WebGL or browser-only game lifecycle code. Physics initialization has its own loading state. A 30-second startup watchdog, renderer error boundary, and context-loss handler provide a usable portfolio exit instead of leaving an indefinite blank canvas.

Each mount owns a fresh `GameRuntime`, input object, Zustand store, and controller. Exit unmounts the scene, clears input listeners, releases physics resources, and returns focus to the launch button. Controller setup/cleanup uses a layout effect: this releases the custom body/controller before the Rapier provider frees its world in passive cleanup. Browser tests cover this ordering through exit/re-entry and context loss.

## Controller choice

A custom arcade controller supplies movement deltas to Rapier’s kinematic character controller. A dynamic rigid body was not selected: reliable steering, holding a brake on slopes, and stable board orientation would otherwise depend on solver contacts, mass, torque, and friction interactions. The chosen model keeps those tuning decisions explicit while using swept collisions to avoid tunneling through the terrain and obstacles.

`movement.ts` updates a mutable motion record from input and the current terrain normal. Gravity contributes along the board heading; push is speed-limited; drag and braking cap or reduce momentum; grip smooths the velocity direction. `controller.ts` asks Rapier to resolve the requested capsule displacement, stores allowed movement, removes blocked momentum, tracks grounded state, and resets escaped/invalid positions.

The Rapier world owns the kinematic body. The rider mesh is a separate visual representation, allowing its position to interpolate between fixed simulation states and its pose to follow the terrain without rotating the collision capsule. This is an arcade proxy, not an exact snowboard contact model.

## Time, state, and camera

The automatic Physics frame loop is paused. `PhysicsDriver` owns a 1/60-second accumulator, clamps frame catch-up to 0.1 seconds, calls controller calculations before each Rapier step, and interpolates the visible rider between the previous/current simulation positions. Physics and camera updates use ordered frame callbacks; the camera reads the interpolated position.

Fast-changing simulation values live in the runtime and controller. Zustand holds only session status, reset generation, debug preference, and telemetry snapshots. HUD publishing is throttled to 10 Hz, with immediate synchronization on pause/reset and suppression of unchanged snapshots. React is not updated for each simulation step.

The follow camera uses exponential damping, a fixed downhill heading, an elevated look-ahead view, and checks against the same terrain triangles. Both its own clearance and its line of sight to the rider are protected. Reset changes an epoch so the camera intentionally returns to spawn instead of flying across the mountain.

## Geometry and rendering

One deterministic height function builds a typed position/index mesh. Both the rendered terrain and Rapier collision trimesh use those exact arrays. Movement/camera queries use barycentric sampling of the same triangulation, including ramp geometry. Trees and boundary colliders are lightweight primitives; every boundary is visibly marked. No external licensed assets or backend integrations are introduced.

Rendering uses a maximum DPR of 1.5, a single 1024² shadow map, fog, simple materials, and a small tree population. The lazy game chunk is approximately 2.94 MB raw / 1.01 MB gzip, largely engine/physics code including WASM. It is not fetched by the initial portfolio route. The existing build warning remains visible; this milestone does not claim a final loading budget or a broad hardware benchmark.

## Dependency compatibility

No new dependencies or version changes were needed in Milestone 1. The Phase 0 lockfile remains unchanged.

| Package family | Installed selection |
| --- | --- |
| React / React DOM | 18.3.1 |
| Three.js / Three types | 0.170.0 / 0.170.0 |
| React Three Fiber | 8.18.0 |
| Drei | 9.122.0 |
| React Three Rapier | 1.5.0 |
| Zustand | 5.1.0 |
| Vite / React plugin | 8.4.4 / 6.3.1 |
| TypeScript / Tailwind | 5.9.3 / 3.4.18 |

[React Three Fiber’s official compatibility guidance](https://r3f.docs.pmnd.rs/getting-started/introduction) pairs Fiber 8 with React 18. [React Three Rapier’s guidance](https://github.com/pmndrs/react-three-rapier#readme) distinguishes the React 18/Fiber 8 generation from the React 19 generation. Installed declarations were also inspected for character-controller queries and the manual world-step API. A future React 19 move must coordinate Fiber, Drei, and Rapier upgrades.

Use Node 22 or 24 within the existing engine range. Drei retains the previously documented deprecated `three-mesh-bvh@0.7.8` transitive dependency; this prototype does not use BVH helpers. No peer override or warning suppression was introduced.

## Verification boundaries

Unit tests check deterministic terrain, triangle sampling, acceleration limits, braking, jumping, damping, input edges, state transitions, and actual Rapier descent/landing/obstacle/boundary behavior. Browser tests check controls, pause/reset, focus, no-WebGL fallback, context loss, and session disposal. Existing route/metadata/no-JavaScript checks remain across Chromium, Firefox, and WebKit. WebGL acceptance currently targets Chromium; broader device and engine coverage remains later work.
