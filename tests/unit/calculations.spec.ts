import { test, expect } from '@playwright/test';
import { GAME, TERRAIN } from '../../src/game/config';
import { advanceMotion, createMotion, damping, type MovementInput } from '../../src/game/movement';
import { createTerrain, sampleSurface, terrainHeight } from '../../src/world/terrain';
const neutral: MovementInput = { steer: 0, push: false, brake: false, slow: false, jump: false };
const flat = { height: 0, nx: 0, ny: 1, nz: 0 };
const slope = { height: 0, nx: 0, ny: 1 / Math.hypot(1, 0.24), nz: 0.24 / Math.hypot(1, 0.24) };

test('terrain is deterministic, finite, and has flat start/runout', () => {
  const a = createTerrain(), b = createTerrain();
  expect(a.positions).toEqual(b.positions);
  expect(a.indices).toEqual(b.indices);
  expect(createTerrain(7).positions).not.toEqual(a.positions);
  expect([...a.positions].every(Number.isFinite)).toBe(true);
  expect(Math.max(...a.indices)).toBeLessThan(a.positions.length / 3);
  expect(terrainHeight(0, 8)).toBe(terrainHeight(0, 20));
  expect(terrainHeight(0, 230)).toBe(terrainHeight(0, 250));
  expect(terrainHeight(0, 80)).toBeGreaterThan(terrainHeight(0, 100));
});

test('surface sampling matches actual triangle vertices and centroids', () => {
  const data = createTerrain();
  const out = { ...flat };
  for (let i = 0; i < data.indices.length; i += 111) {
    const face = Math.floor(i / 3) * 3;
    const points = [0, 1, 2].map(j => data.indices[face + j] * 3);
    const x = points.reduce((sum, p) => sum + data.positions[p], 0) / 3;
    const z = points.reduce((sum, p) => sum + data.positions[p + 2], 0) / 3;
    const y = points.reduce((sum, p) => sum + data.positions[p + 1], 0) / 3;
    expect(sampleSurface(data, x, z, out).height).toBeCloseTo(y, 4);
    expect(out.ny).toBeGreaterThan(0);
  }
  expect(sampleSurface(data, 0, TERRAIN.minZ, out).height).toBeCloseTo(42);
});

test('gravity accelerates downhill with bounded speed; brakes hold and runout stops', () => {
  const state = { ...createMotion(), grounded: true };
  for (let i = 0; i < 3600; i++) advanceMotion(state, neutral, slope, false, GAME.step);
  expect(state.speed).toBeGreaterThan(10);
  expect(state.speed).toBeLessThanOrEqual(GAME.maxSpeed);
  for (let i = 0; i < 180; i++) advanceMotion(state, { ...neutral, brake: true }, slope, false, GAME.step);
  expect(state.speed).toBe(0);
  expect(state.vz).toBe(0);
  state.speed = 18;
  for (let i = 0; i < 300; i++) advanceMotion(state, neutral, flat, true, GAME.step);
  expect(state.speed).toBe(0);
});

test('push starts on flat ground; steering is smooth; jump has no midair repeat', () => {
  const state = { ...createMotion(), grounded: true };
  advanceMotion(state, { ...neutral, push: true, steer: 1 }, flat, false, GAME.step);
  expect(state.speed).toBeGreaterThan(0);
  expect(state.heading).toBeGreaterThan(0);
  expect(state.heading).toBeLessThan(GAME.maxHeading);
  advanceMotion(state, { ...neutral, jump: true }, flat, false, GAME.step);
  expect(state.grounded).toBe(false);
  expect(state.vy).toBe(GAME.jumpSpeed);
  advanceMotion(state, { ...neutral, jump: true }, flat, false, GAME.step);
  expect(state.vy).toBeLessThan(GAME.jumpSpeed);
});

test('damping is frame-rate independent; integration stays close across step sizes', () => {
  const decay = (hz: number) => { let v = 0; for (let i = 0; i < hz; i++) v += (1 - v) * damping(4, 1 / hz); return v; };
  expect(decay(30)).toBeCloseTo(decay(144), 12);
  const run = (hz: number) => { const s = { ...createMotion(), grounded: true }; for (let i = 0; i < hz * 10; i++) advanceMotion(s, neutral, slope, false, 1 / hz); return s.speed; };
  expect(Math.abs(run(30) - run(120))).toBeLessThan(0.1);
});
