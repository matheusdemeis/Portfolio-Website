import { test, expect } from '@playwright/test';
import RAPIER from '@dimforge/rapier3d-compat';
import { SnowboardController } from '../../src/game/controller';
import { createTerrain, sampleSurface } from '../../src/world/terrain';
import { GAME, PLAYER_CLEARANCE } from '../../src/game/config';
import type { MovementInput } from '../../src/game/movement';
const neutral: MovementInput = { steer: 0, push: false, slow: false, brake: false, jump: false };

test('real Rapier descent, ramp flight, landing, braking, and reset', async () => {
  await RAPIER.init();
  const terrain = createTerrain();
  const world = new RAPIER.World({ x: 0, y: -GAME.gravity, z: 0 });
  world.timestep = GAME.step;
  world.createCollider(RAPIER.ColliderDesc.trimesh(terrain.positions, terrain.indices));
  const player = new SnowboardController(world, RAPIER, terrain);
  const ground = { height: 0, nx: 0, ny: 1, nz: 0 };
  const tick = (input = neutral) => { player.step(input); world.step(); };
  let airborne = false, landed = false, rampFlight = false, maxSpeed = 0;
  for (let i = 0; i < 60 * 45; i++) {
    tick({ ...neutral, push: player.position.z < 50, jump: i === 400 });
    sampleSurface(terrain, player.position.x, player.position.z, ground);
    expect(player.position.y - PLAYER_CLEARANCE).toBeGreaterThanOrEqual(ground.height - 0.08);
    if (!player.motion.grounded) airborne = true;
    if (!player.motion.grounded && player.position.z > 122 && player.position.z < 135) rampFlight = true;
    if (airborne && player.motion.grounded) landed = true;
    maxSpeed = Math.max(maxSpeed, player.motion.speed);
  }
  expect(airborne).toBe(true); expect(landed).toBe(true); expect(rampFlight).toBe(true);
  expect(maxSpeed).toBeGreaterThan(10);
  expect(player.position.z).toBeGreaterThan(214);
  expect(player.position.z).toBeLessThan(250);
  expect(player.motion.speed).toBeLessThan(0.01);
  expect(player.resetCount).toBe(1);
  player.reset();
  expect(player.position.z).toBe(GAME.spawn.z);
  expect(player.motion.speed).toBe(0);
  for (let i = 0; i < 300; i++) tick({ ...neutral, push: true });
  for (let i = 0; i < 120; i++) tick({ ...neutral, brake: true });
  expect(player.motion.speed).toBe(0);
  player.dispose(); world.free();
});

test('swept collision deflects around a trunk and blocks the lateral boundary', async () => {
  await RAPIER.init();
  const terrain = createTerrain();
  const world = new RAPIER.World({ x: 0, y: -GAME.gravity, z: 0 });
  world.timestep = GAME.step;
  world.createCollider(RAPIER.ColliderDesc.trimesh(terrain.positions, terrain.indices));
  world.createCollider(RAPIER.ColliderDesc.cuboid(0.2, 40, 140).setTranslation(35, 25, 124));
  const ground = sampleSurface(terrain, 0, 40, { height: 0, nx: 0, ny: 1, nz: 0 });
  const trunk = world.createCollider(RAPIER.ColliderDesc.cylinder(2, 0.4).setTranslation(0, ground.height + 2, 40));
  const player = new SnowboardController(world, RAPIER, terrain);
  let contacted = false;
  let slowed = false;
  for (let i = 0; i < 900; i++) {
    player.step({ ...neutral, push: true }); world.step();
    const separation = Math.hypot(player.position.x, player.position.z - 40);
    // Sliding around the cylinder is allowed; crossing through its volume is not.
    expect(separation).toBeGreaterThanOrEqual(GAME.colliderRadius + 0.4 - 0.01);
    if (separation < 0.9) {
      contacted = true;
      if (player.motion.speed < 1) slowed = true;
    }
  }
  expect(contacted).toBe(true);
  expect(slowed).toBe(true);
  world.removeCollider(trunk, true);
  player.reset();
  for (let i = 0; i < 1800; i++) { player.step({ ...neutral, push: true, steer: 1 }); world.step(); }
  expect(player.position.x).toBeGreaterThan(25);
  expect(player.position.x).toBeLessThan(34.5);
  expect(player.resetCount).toBe(2);
  player.dispose(); world.free();
});
