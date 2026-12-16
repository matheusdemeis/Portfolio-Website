import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import { GAME } from './config';
import { damping } from './movement';
import type { GameRuntime } from './runtime';
import { sampleSurface, type TerrainData } from '../world/terrain';

export function FollowCamera({ runtime, terrain }: { runtime: GameRuntime; terrain: TerrainData }) {
  const epoch = useRef(-1);
  const scratch = useRef({ desired: new Vector3(), look: new Vector3(), target: new Vector3(), ground: { height: 0, nx: 0, ny: 1, nz: 0 } });
  useFrame(({ camera }, delta) => {
    if (!runtime.controller) return;
    const player = runtime.renderPosition;
    const { desired, target, look, ground } = scratch.current;
    desired.set(player.x, player.y + GAME.camera.height, player.z - GAME.camera.distance);
    desired.y = Math.max(desired.y, sampleSurface(terrain, desired.x, desired.z, ground).height + GAME.camera.clearance);
    const snap = epoch.current !== runtime.cameraEpoch;
    if (snap) { camera.position.copy(desired); epoch.current = runtime.cameraEpoch; }
    else camera.position.lerp(desired, damping(GAME.camera.damping, Math.min(delta, GAME.maxFrameDelta)));
    // Keep both the camera and its sightline above the same triangulated terrain.
    camera.position.y = Math.max(camera.position.y, sampleSurface(terrain, camera.position.x, camera.position.z, ground).height + GAME.camera.clearance);
    for (let i = 1; i < 8; i++) {
      const t = i / 8;
      const x = player.x + (camera.position.x - player.x) * t;
      const z = player.z + (camera.position.z - player.z) * t;
      const floor = sampleSurface(terrain, x, z, ground).height + 0.6;
      camera.position.y = Math.max(camera.position.y, player.y + (floor - player.y) / t);
    }
    target.set(player.x, player.y + 0.6, player.z + GAME.camera.lookAhead);
    if (snap) look.copy(target);
    else look.lerp(target, damping(7, Math.min(delta, GAME.maxFrameDelta)));
    camera.lookAt(look);
  }, -10);
  return null;
}
