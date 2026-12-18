import { useStore } from 'zustand';
import type { GameRuntime } from '../game/runtime';

export function GameHud({ runtime, onRide, onExit }: { runtime: GameRuntime; onRide: () => void; onExit: () => void }) {
  const status = useStore(runtime.store, state => state.status);
  const telemetry = useStore(runtime.store, state => state.telemetry);
  const debug = useStore(runtime.store, state => state.debug);
  const active = status === 'running';
  return <div className="game-hud">
    <header className="game-topbar">
      <div><h1>OFF-PISTE<span aria-hidden="true"> /</span></h1><p>ALPINE FIELD NOTES · 001</p></div>
      <button className="game-button game-button-quiet" onClick={onExit}>Exit to portfolio</button>
    </header>
    <div className="game-readout">
      <span className="game-label">GROUND SPEED</span>
      <div><output aria-label="Speed in kilometres per hour">{telemetry.speed.toString().padStart(2, '0')}</output><span>km/h</span></div>
      <output className="game-grounded" aria-label="Rider status">{telemetry.grounded ? 'On snow' : 'Airborne'}</output>
      <progress aria-label="Descent progress" value={telemetry.progress} max={100} />
    </div>
    {!active && <div className="game-prompt" role="status">
      <span className="game-label">{status === 'loading' ? 'PREPARING THE RUN' : status === 'paused' ? 'TAKE A BREATH' : 'YOUR FIRST TRACKS'}</span>
      <h2>{status === 'loading' ? 'Finding fresh snow…' : status === 'paused' ? 'Descent paused.' : 'A little gravity. A lot of possibility.'}</h2>
      <p>{status === 'loading' ? 'Loading the mountain and collision system.' : 'Push off with W. Find your edge with A / D. The slope does the rest.'}</p>
      {status !== 'loading' && <button className="game-button game-button-primary" onClick={onRide}>{status === 'paused' ? 'Resume descent' : 'Start descent'} <span aria-hidden="true">↗</span></button>}
    </div>}
    <footer className="game-bottom">
      <details className="game-controls" open>
        <summary>Controls <span>Keyboard prototype</span></summary>
        <dl>
          <div><dt>W / ↑</dt><dd>Push</dd></div><div><dt>A D / ← →</dt><dd>Carve</dd></div>
          <div><dt>S / ↓</dt><dd>Slow</dd></div><div><dt>Shift</dt><dd>Brake</dd></div>
          <div><dt>Space</dt><dd>Jump</dd></div><div><dt>R</dt><dd>Reset</dd></div><div><dt>Esc</dt><dd>Pause</dd></div>
        </dl>
      </details>
      <div className="game-actions">
        {import.meta.env.DEV && <button className="game-button game-button-quiet" aria-pressed={debug} onClick={() => runtime.store.getState().toggleDebug()}>Debug</button>}
        <button className="game-button" disabled={status === 'loading'} onClick={() => { runtime.store.getState().reset(); }}>Reset rider</button>
        <button className="game-button" disabled={!active} onClick={() => runtime.store.getState().pause()}>Pause</button>
      </div>
    </footer>
    {import.meta.env.DEV && debug && <output className="game-debug">x {telemetry.x.toFixed(1)} · y {telemetry.y.toFixed(1)} · z {telemetry.z.toFixed(1)}<br />60 Hz physics · {telemetry.progress}% of run</output>}
  </div>;
}
