import { test, expect } from '@playwright/test';
import { GameInput } from '../../src/game/input';
import { createGameStore } from '../../src/state/gameState';

test('input aliases are independent; jumps are edge triggered and clear releases everything', () => {
  const input = new GameInput();
  expect(input.press('KeyQ')).toBe(false);
  input.press('KeyW'); input.press('ArrowUp'); input.release('KeyW');
  expect(input.read().push).toBe(true);
  input.press('Space'); expect(input.read().jump).toBe(true);
  input.press('Space'); expect(input.read().jump).toBe(false);
  input.release('Space'); input.press('Space'); expect(input.read().jump).toBe(true);
  input.press('KeyA'); expect(input.read().steer).toBe(1);
  input.clear(); expect(input.read()).toEqual({ push: false, slow: false, brake: false, jump: false, steer: 0 });
});

test('game requires readiness, pauses explicitly, and resets without erasing settings', () => {
  const store = createGameStore();
  store.getState().start(); expect(store.getState().status).toBe('loading');
  store.getState().ready(); store.getState().start(); expect(store.getState().status).toBe('running');
  store.getState().pause(); expect(store.getState().status).toBe('paused');
  store.getState().toggleDebug(); store.getState().reset();
  expect(store.getState().status).toBe('ready');
  expect(store.getState().resetVersion).toBe(1);
  expect(store.getState().debug).toBe(true);
  expect(store.getState().telemetry.speed).toBe(0);
  store.getState().fail(); store.getState().start(); expect(store.getState().status).toBe('error');
});
