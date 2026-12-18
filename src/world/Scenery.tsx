import { useMemo } from 'react';
import { CuboidCollider, CylinderCollider, RigidBody } from '@react-three/rapier';
import { Line } from '@react-three/drei';
import { TERRAIN } from '../game/config';
import { sampleSurface, type TerrainData } from './terrain';

export function Scenery({ terrain }: { terrain: TerrainData }) {
  const layout = useMemo(() => {
    const surface = { height: 0, nx: 0, ny: 1, nz: 0 };
    const trees: { x: number; y: number; z: number; size: number }[] = [];
    const edges: [number, number, number][][] = [];
    for (const side of [-1, 1]) {
      const points: [number, number, number][] = [];
      for (let z = -4; z < TERRAIN.endZ; z += 10) {
        const x = TERRAIN.rideHalfWidth * side;
        points.push([x, sampleSurface(terrain, x, z, surface).height + 1.1, z]);
      }
      points.push([TERRAIN.rideHalfWidth * side, sampleSurface(terrain, TERRAIN.rideHalfWidth * side, TERRAIN.endZ, surface).height + 1.1, TERRAIN.endZ]);
      edges.push(points);
      for (let i = 0; i < 18; i++) {
        const x = side * (18 + (Math.sin(i * 7 + TERRAIN.seed) + 1) * 5);
        const z = 35 + i * 10;
        trees.push({ x, y: sampleSurface(terrain, x, z, surface).height, z, size: 0.85 + (Math.sin(i * 3) + 1) * 0.25 });
      }
    }
    for (const z of [-4, TERRAIN.endZ]) {
      const points: [number, number, number][] = [];
      for (let x = -35; x <= 35; x += 5) points.push([x, sampleSurface(terrain, x, z, surface).height + 1.1, z]);
      edges.push(points);
    }
    return { trees, edges };
  }, [terrain]);
  return (
    <>
      <RigidBody type="fixed" colliders={false}>
        {layout.trees.map((tree, index) => (
          <group key={index} position={[tree.x, tree.y, tree.z]}>
            <CylinderCollider args={[1.2 * tree.size, 0.32]} position={[0, 1.2 * tree.size, 0]} />
            <group scale={tree.size}>
              <mesh position={[0, 1, 0]}><cylinderGeometry args={[0.2, 0.3, 2, 6]} /><meshStandardMaterial color="#665748" /></mesh>
              <mesh position={[0, 2.4, 0]} castShadow><coneGeometry args={[1.5, 3.8, 7]} /><meshStandardMaterial color="#33595d" flatShading /></mesh>
              <mesh position={[0, 3.1, 0]}><coneGeometry args={[1.05, 2.6, 7]} /><meshStandardMaterial color="#e1eef2" flatShading /></mesh>
            </group>
          </group>
        ))}
        {[-1, 1].map(side => <CuboidCollider key={side} args={[0.2, 40, 140]} position={[side * TERRAIN.rideHalfWidth, 25, 124]} />)}
        <CuboidCollider args={[35, 40, 0.2]} position={[0, 25, TERRAIN.endZ]} />
        <CuboidCollider args={[35, 40, 0.2]} position={[0, 25, -4]} />
      </RigidBody>
      {layout.edges.map((points, side) => <group key={side}>
        <Line points={points} color="#dc6b36" lineWidth={1.8} />
        {points.map(([x, y, z]) => <mesh key={`${x}:${z}`} position={[x, y - 0.4, z]}><cylinderGeometry args={[0.06, 0.06, 1.5, 5]} /><meshStandardMaterial color="#183845" /></mesh>)}
      </group>)}
      {/* These markers identify the launch and runout without adding later resort content. */}
      {[24, TERRAIN.finishZ].map(z => <group key={z}>
        {[-6, 6].map(x => <mesh key={x} position={[x, sampleSurface(terrain, x, z, { height: 0, nx: 0, ny: 1, nz: 0 }).height + 1, z]}>
          <boxGeometry args={[0.18, 2, 0.18]} /><meshStandardMaterial color="#ef783b" />
        </mesh>)}
      </group>)}
    </>
  );
}
