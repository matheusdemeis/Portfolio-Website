import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { useStore } from 'zustand';
import { createRuntime } from '../game/runtime';
import { bindGameplayInput } from '../game/input';
import { GameScene } from './GameScene';
import { GameHud } from './GameHud';
import './game.css';

function Fallback({ onExit }: { onExit: () => void }) {
  return <section className="game-fallback"><p className="eyebrow">OFF-PISTE</p><h2>The mountain couldn’t load.</h2><p>This prototype needs WebGL 2 and a keyboard. Try a browser with hardware acceleration, or return to the portfolio.</p><button className="game-button" onClick={onExit}>Back to portfolio</button></section>;
}
class GameBoundary extends Component<{ children: ReactNode; onExit: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <Fallback onExit={this.props.onExit} /> : this.props.children; }
}

function Experience({ onExit }: { onExit: () => void }) {
  const [runtime] = useState(createRuntime);
  const surface = useRef<HTMLDivElement>(null);
  const status = useStore(runtime.store, state => state.status);
  useEffect(() => {
    if (!surface.current) return;
    return bindGameplayInput(surface.current, runtime.input, () => runtime.store.getState().reset(), () => runtime.store.getState().pause());
  }, [runtime]);
  useEffect(() => {
    if (status !== 'loading') return;
    const timeout = window.setTimeout(() => runtime.store.getState().fail(), 30000);
    return () => window.clearTimeout(timeout);
  }, [runtime, status]);
  if (status === 'error') return <Fallback onExit={onExit} />;
  const ride = () => { runtime.store.getState().start(); surface.current?.focus({ preventScroll: true }); };
  return <section className="game-experience" aria-label="Snowboarding prototype">
    <div ref={surface} className="game-surface" tabIndex={0} role="region" aria-label="Snowboard controls. W to push, A and D to carve, Shift to brake, Space to jump, Escape to pause."
      onPointerDown={() => { if (runtime.store.getState().status !== 'loading') ride(); }}>
      <Canvas shadows dpr={[1, 1.5]} camera={{ fov: 50, near: 0.1, far: 400, position: [0, 49, 2] }} gl={{ antialias: true, powerPreference: 'high-performance' }} fallback={<Fallback onExit={onExit} />}>
        <Suspense fallback={null}><GameScene runtime={runtime} /></Suspense>
      </Canvas>
    </div>
    <GameHud runtime={runtime} onRide={ride} onExit={onExit} />
  </section>;
}

export default function GameExperience({ onExit }: { onExit: () => void }) {
  return <GameBoundary onExit={onExit}><Experience onExit={onExit} /></GameBoundary>;
}
