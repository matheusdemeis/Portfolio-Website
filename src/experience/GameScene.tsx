import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { DirectionalLight } from 'three';
import { useStore } from 'zustand';
import { GAME } from '../game/config';
import { PhysicsDriver } from '../game/PhysicsDriver';
import { Player } from '../game/Player';
import { FollowCamera } from '../game/FollowCamera';
import type { GameRuntime } from '../game/runtime';
import { createTerrain } from '../world/terrain';
import { Terrain } from '../world/TerrainMesh';
import { Scenery } from '../world/Scenery';

function Sun({ runtime }: { runtime: GameRuntime }) {
  const light = useRef<DirectionalLight>(null);
  useFrame(() => {
    if (!light.current) return;
    light.current.position.copy(runtime.renderPosition).add({ x: -35, y: 65, z: -35 });
    light.current.target.position.copy(runtime.renderPosition);
    light.current.target.updateMatrixWorld();
  }, -5);
  return <directionalLight ref={light} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-45} shadow-camera-right={45} shadow-camera-top={45} shadow-camera-bottom={-45} shadow-camera-near={1} shadow-camera-far={180} shadow-normalBias={0.06} />;
}

function ContextLifecycle({ runtime }: { runtime: GameRuntime }) {
  const canvas = useThree(state => state.gl.domElement);
  useEffect(() => {
    const lost = (event: Event) => { event.preventDefault(); runtime.store.getState().fail(); };
    canvas.addEventListener('webglcontextlost', lost);
    return () => canvas.removeEventListener('webglcontextlost', lost);
  }, [canvas, runtime]);
  return null;
}

export function GameScene({ runtime }: { runtime: GameRuntime }) {
  const terrain = useMemo(() => createTerrain(), []);
  const debug = useStore(runtime.store, state => state.debug);
  return <>
    <color attach="background" args={['#c5dce6']} />
    <fog attach="fog" args={['#c5dce6', 50, 155]} />
    <Sky sunPosition={[-35, 65, -35]} turbidity={4} rayleigh={0.6} />
    <hemisphereLight args={['#d6efff', '#7697a3', 1.5]} />
    <Sun runtime={runtime} />
    <Physics gravity={[0, -GAME.gravity, 0]} timeStep={GAME.step} paused interpolate={false} colliders={false} debug={import.meta.env.DEV && debug}>
      <Terrain data={terrain} />
      <Scenery terrain={terrain} />
      <PhysicsDriver runtime={runtime} terrain={terrain} />
      <Player runtime={runtime} />
      <FollowCamera runtime={runtime} terrain={terrain} />
    </Physics>
    <ContextLifecycle runtime={runtime} />
  </>;
}
