// Compile-time integration check only; never mounted or shipped with the application.
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { Vector3 } from 'three';
import { create } from 'zustand';

export const useCompatibilityStore = create<{ ready: boolean }>(() => ({ ready: false }));

export function StackCompatibilityFixture() {
  return (
    <Canvas camera={{ position: new Vector3(0, 1, 5) }}>
      <Physics paused><OrbitControls /></Physics>
    </Canvas>
  );
}
