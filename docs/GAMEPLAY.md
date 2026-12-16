# OFF-PISTE gameplay direction

This document describes intent only. Phase 0 implements no snowboarding mechanics.

The experience is an explorable mountain portfolio. Visitors should discover Matheus’s projects, background, and contact links through a playful snowboard journey, while direct HTML access remains available. Use Bruno Simon’s emphasis on exploration and personality as inspiration; create an original snowboarding interaction and world.

## Milestone 1 hypothesis

Start with a rider on a simple slope, controllable steering and speed management, a follow camera, collision, and a reliable reset. Use primitive geometry until handling is useful. Proposed controls are WASD/arrow keys for steering and speed control, an explicit reset action, and pause; exact bindings and behavior are to be validated during Milestone 1. Touch/gamepad support and movement model are not yet decided.

Acceptance should demonstrate stable descent, steering in both directions, collision without obvious tunneling, recovery from leaving bounds, and comparable behavior across frame rates. Decide body shape, grounded detection, friction, slope response, braking, and camera smoothing through measured prototypes. Do not invent final constants in Phase 0.

## Exploration principles

- Make landmarks readable and destination interaction explicit. Opening a portfolio panel should stop or safely pause movement and move keyboard focus predictably.
- Keep projects and contact information accessible without completing challenges or mastering movement.
- Provide visible control help, pause, reset, reduced-motion support, and a non-WebGL route through the content.
- Avoid automatic audio. Later audio features need an explicit enable action and persistent mute preference.
- Release held inputs on window blur and pause; do not capture movement keys while someone is using DOM controls or reading content.

## Later possibilities, not commitments

Runs, optional challenges, tricks, collectibles, lifts, and resort activities belong to later milestones. Choose them based on how well they support portfolio discovery and fit device/performance constraints. Scoring, saving progression, multiplayer, accounts, and backend services are not part of Phase 0.

Asset style, mountain scale, physics model, mobile interaction, performance targets, and detailed destination mapping remain open. Resolve each when its milestone starts; preserve the project’s simple architecture until then.
