import { useLayoutEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useRapier } from '@react-three/rapier';
import { GAME, TERRAIN } from './config';
import { SnowboardController } from './controller';
import type { GameRuntime } from './runtime';
import { clamp, type TerrainData } from '../world/terrain';

function publishTelemetry(runtime: GameRuntime) {
  const controller = runtime.controller;
  if (!controller) return;
  runtime.store.getState().publish({
    speed: Math.round(Math.hypot(controller.motion.vx, controller.motion.vz) * 3.6),
    grounded: controller.motion.grounded,
    progress: Math.round(clamp((controller.position.z - GAME.spawn.z) / (TERRAIN.finishZ - GAME.spawn.z), 0, 1) * 100),
    ...controller.position,
  });
}

/** Own the fixed-step budget; Rapier's automatic frame loop is paused. */
export function PhysicsDriver({ runtime, terrain }: { runtime: GameRuntime; terrain: TerrainData }) {
  const { world, rapier, step } = useRapier();
  const accumulator = useRef(0);
  const hudTime = useRef(0);
  // Layout cleanup releases our controller before Physics frees its world in passive cleanup.
  useLayoutEffect(() => {
    const controller = new SnowboardController(world, rapier, terrain);
    runtime.attach(controller);
    runtime.renderPosition.copy(controller.position);
    runtime.resetCamera();
    publishTelemetry(runtime);
    runtime.store.getState().ready();
    const unsubscribe = runtime.store.subscribe((state, previous) => {
      if (state.status !== previous.status && state.status === 'paused') publishTelemetry(runtime);
      if (state.status !== 'running') { runtime.input.clear(); accumulator.current = 0; }
      if (state.resetVersion !== previous.resetVersion) {
        runtime.input.clear(); controller.reset(); runtime.renderPosition.copy(controller.position);
        runtime.resetCamera(); accumulator.current = 0;
        publishTelemetry(runtime);
      }
    });
    return () => { unsubscribe(); runtime.detach(); controller.dispose(); };
  }, [world, rapier, runtime, terrain]);

  useFrame((_, delta) => {
    const controller = runtime.controller;
    if (!controller) return;
    const running = runtime.store.getState().status === 'running';
    if (running) {
      accumulator.current += Math.min(delta, GAME.maxFrameDelta);
      while (accumulator.current >= GAME.step) {
        const epoch = controller.resetCount;
        controller.step(runtime.input.read());
        step(GAME.step);
        if (epoch !== controller.resetCount) runtime.resetCamera();
        accumulator.current -= GAME.step;
      }
      const alpha = accumulator.current / GAME.step;
      runtime.renderPosition.set(
        controller.previous.x + (controller.position.x - controller.previous.x) * alpha,
        controller.previous.y + (controller.position.y - controller.previous.y) * alpha,
        controller.previous.z + (controller.position.z - controller.previous.z) * alpha,
      );
    } else runtime.renderPosition.copy(controller.position);
    hudTime.current += delta;
    if (hudTime.current >= GAME.hudInterval) {
      hudTime.current = 0;
      publishTelemetry(runtime);
    }
  }, -100);
  return null;
}
