import { useMemo, useEffect } from 'react';
import { BufferGeometry, BufferAttribute } from 'three';
import { RigidBody, TrimeshCollider } from '@react-three/rapier';
import type { TerrainData } from './terrain';

export function Terrain({ data }: { data: TerrainData }) {
  const geometry = useMemo(() => {
    const result = new BufferGeometry();
    result.setAttribute('position', new BufferAttribute(data.positions, 3));
    result.setIndex(new BufferAttribute(data.indices, 1));
    result.computeVertexNormals();
    return result;
  }, [data]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <RigidBody type="fixed" colliders={false}>
      <TrimeshCollider args={[data.positions, data.indices]} friction={0} restitution={0} />
      <mesh geometry={geometry} receiveShadow>
        <meshStandardMaterial color="#edf6fa" roughness={0.94} flatShading />
      </mesh>
    </RigidBody>
  );
}
