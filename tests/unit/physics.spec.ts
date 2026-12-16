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
  let airborne = false, landed = false, maxSpeed = 0;
  for (let i = 0; i < 60 * 45; i++) {
    tick({ ...neutral, push: player.position.z < 50, jump: i === 400 });
    sampleSurface(terrain, player.position.x, player.position.z, ground);
    expect(player.position.y - PLAYER_CLEARANCE).toBeGreaterThanOrEqual(ground.height - 0.08);
    if (!player.motion.grounded) airborne = true;
    if (airborne && player.motion.grounded) landed = true;
    maxSpeed = Math.max(maxSpeed, player.motion.speed);
  }
  expect(airborne).toBe(true); expect(landed).toBe(true);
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
