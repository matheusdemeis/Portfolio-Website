# OFF-PISTE gameplay

Milestone 1 is a keyboard-controlled arcade snowboarding prototype. It contains one small procedural run, not the final resort. Enter it from the existing homepage with **Enter the mountain**, then **Start descent**. The HTML portfolio remains accessible through **Exit to portfolio** and when WebGL is unavailable.

## Controls

| Input | Behavior |
| --- | --- |
| W / Up | Limited push to start on the launch pad or flatter terrain |
| A / Left, D / Right | Smooth carving left/right relative to the downhill camera |
| S / Down | Controlled slowdown |
| Shift | Strong braking; holds still on a slope |
| Space | Jump once per press while grounded |
| R | Reset position, momentum, heading, and camera to spawn |
| Escape | Pause; resume with the HTML button or click the game surface |
| Tab | Move focus to ordinary HTML controls; leaving the surface pauses gameplay |

Movement keys prevent page scrolling only while the game surface owns focus. Buttons and links retain normal keyboard behavior. Window blur, hidden document, and leaving the surface clear all held input and pause. Releasing one alias does not cancel another held alias. No pointer lock or fullscreen API is required.

The HUD displays speed in km/h, on-snow/airborne state, descent progress, controls, reset, pause, and exit. The **Debug** button exists only in `npm run dev`; it exposes Rapier collider outlines and position telemetry. Debug is not shipped as a production control.

## Movement model

Custom speed and steering calculations feed Rapier’s kinematic character controller. A swept vertical capsule resolves terrain, trunks, and boundary collisions. This avoids the tipping, solver friction, and rebound tuning required by a fully dynamic snowboard body. Gravity projected along the terrain accelerates the rider; this is not constant scripted downhill motion.

Steering changes board heading smoothly, then lateral grip redirects horizontal momentum. Heading is bounded to approximately ±70° from downhill, so this prototype supports carving rather than unrestricted turns or riding backward. Airborne movement preserves horizontal momentum; jumping cannot repeat until landing. Vertical gravity and collision queries determine landing without restitution bounce. Small ground snapping maintains contact over modest downhill transitions; rising ramp takeoff and jumps disable snapping.

A cylinder can deflect the rider sideways. Collision response retains the actual allowed displacement and removes blocked momentum. It does not pin the rider permanently in front of a round obstacle. The test suite checks separation from obstacle volumes and confinement by the side boundary.

## Terrain and run

World +Z is downhill; the fixed-heading camera looks in that direction, making world +X screen-left. Terrain spans 80 × 280 metres with a 2 m grid (5,781 vertices / 11,200 triangles). Visual geometry and the Rapier trimesh share the same position/index arrays. Barycentric height/normal sampling uses those exact triangles for movement and camera clearance.

A deterministic seed controls gentle ripples and tree placement. The launch pad is flat through z=24; the descent eases into and out of a 24% grade. The center ramp rises 2.6 m above the base slope between z=116 and 122, then falls away by z=126. The runout is flat after z=208, with added deceleration from z=214. Orange ropes and posts mark all four boundaries; fixed colliders enforce them. Trees use simple geometry and trunk colliders. There are no downloaded models, textures, sounds, or paid assets.

## Tuning

All primary gameplay values live in `src/game/config.ts`.

| Parameter | Current value | What to evaluate next |
| --- | --- | --- |
| Fixed timestep | 1/60 s | Retain until measured evidence justifies changing it |
| Maximum catch-up | 0.1 s/frame | Limits a long frame to six simulation steps; slow devices lose simulation time rather than receiving a large jump |
| Gravity | 22 m/s² | Downhill acceleration and airborne duration |
| Maximum speed | 18 m/s (64.8 km/h) | Readability, stopping distance, and collision margins |
| Push acceleration / limit | 7 m/s² / 7 m/s | Time to leave the flat launch area |
| Steering response / max heading | 4.5 s⁻¹ / 1.22 rad | Turn responsiveness and available traverse angle |
| Grip | 7 s⁻¹ | How quickly velocity follows the board’s heading |
| Slow / brake | 7 / 15 m/s² | Speed control and ability to hold on steeper slopes |
| Rolling / quadratic drag | 0.32 / 0.012 | Coasting speed and terminal speed |
| Jump speed | 7 m/s | Jump height and airtime |
| Ground snap / collision offset | 0.28 / 0.025 m | Stable contact without sticking to a jump takeoff |
| Capsule radius / half-height | 0.35 / 0.45 m | Clearance and obstacle behavior; capsule total height is 1.6 m |
| Runout deceleration | 4.5 m/s² | Passive stopping distance after release of push |
| Camera height / distance | 6 / 10 m | Rider visibility and terrain anticipation |
| Camera look-ahead / damping | 7 m / 4 s⁻¹ | Upcoming-run visibility and smooth following |
| HUD interval | 0.1 s | Readable telemetry without per-frame React updates |

Tune steering response and grip together first, then gravity/drag and braking. Check both smooth slopes and the ramp after changing ground snap or jump speed. Keep the fixed step and matching collision mesh intact while tuning.

## Limitations and next milestones

The rider is a primitive placeholder with a capsule collision proxy, not an articulated board or ragdoll. There are no tricks, edge-specific contact patches, reverse riding, scoring, progression, lifts, multiplayer, or audio. Touch and gamepad input are not implemented; narrow-screen HUD support does not imply mobile gameplay support.

The camera keeps a fixed downhill orientation with exponential damping, terrain clearance, and a checked sightline. It has no orbiting, shake, speed-based FOV, or decorative motion. It follows interpolated simulation positions and snaps intentionally only when resetting. A full comfort/accessibility/device review remains later work.

The render resolution is capped at 1.5 device pixels per CSS pixel; one 1024² directional shadow map follows the rider. The game chunk is loaded on demand and currently includes the physics WASM. Large-chunk warnings are recorded rather than hidden. Broader hardware profiling and optional quality tiers remain future work.

Milestone 2 should expand terrain composition, run readability, and performance budgets. Interactive resort locations and portfolio content integration remain Milestones 3 and 4. Do not begin them automatically.
