import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import { damping } from './movement';
import type { GameRuntime } from './runtime';

export function Player({ runtime }: { runtime: GameRuntime }) {
  const root = useRef<Group>(null);
  const board = useRef<Group>(null);
  useFrame((_, dt) => {
    const controller = runtime.controller;
    if (!root.current || !board.current || !controller) return;
    root.current.position.copy(runtime.renderPosition);
    const { heading, grounded } = controller.motion;
    const { nx, ny, nz } = controller.surface;
    const pitch = grounded ? Math.atan((nx * Math.sin(heading) + nz * Math.cos(heading)) / ny) : -0.06;
    board.current.rotation.x += (pitch - board.current.rotation.x) * damping(12, dt);
    board.current.rotation.y = heading;
    board.current.rotation.z += (-runtime.input.value.steer * 0.16 - board.current.rotation.z) * damping(8, dt);
  }, -50);
  return <group ref={root}><group ref={board}>
    <mesh position={[0, -0.72, 0]} castShadow><boxGeometry args={[0.48, 0.12, 2.1]} /><meshStandardMaterial color="#ef783b" /></mesh>
    {[-0.9, 0.9].map(z => <mesh key={z} position={[0, -0.65, z]} rotation={[z * 0.14, 0, 0]}><boxGeometry args={[0.48, 0.1, 0.35]} /><meshStandardMaterial color="#142e40" /></mesh>)}
    {[-0.3, 0.3].map(z => <group key={z}>
      <mesh position={[0, -0.58, z]} castShadow><boxGeometry args={[0.4, 0.2, 0.24]} /><meshStandardMaterial color="#152e42" /></mesh>
      <mesh position={[0, -0.23, z]} rotation={[z * 0.4, 0, 0]} castShadow><boxGeometry args={[0.22, 0.62, 0.24]} /><meshStandardMaterial color="#25485a" /></mesh>
    </group>)}
    <mesh position={[0, 0.28, 0]} castShadow><boxGeometry args={[0.55, 0.65, 0.38]} /><meshStandardMaterial color="#f18043" /></mesh>
    <mesh position={[0, 0.88, 0]} castShadow><sphereGeometry args={[0.28, 12, 10]} /><meshStandardMaterial color="#17394d" /></mesh>
    <mesh position={[0, 0.9, 0.23]}><boxGeometry args={[0.4, 0.12, 0.09]} /><meshStandardMaterial color="#c6e8f3" metalness={0.2} roughness={0.35} /></mesh>
    {[-1, 1].map(side => <mesh key={side} position={[side * 0.43, 0.25, 0]} rotation={[0, 0, side * 0.5]} castShadow><boxGeometry args={[0.2, 0.6, 0.2]} /><meshStandardMaterial color="#df6d38" /></mesh>)}
  </group></group>;
}
