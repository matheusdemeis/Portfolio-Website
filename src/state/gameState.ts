import { createStore } from 'zustand/vanilla';
export type GameStatus = 'loading' | 'ready' | 'running' | 'paused' | 'error';
export interface Telemetry { speed: number; grounded: boolean; progress: number; x: number; y: number; z: number }
export interface GameState {
  status: GameStatus;
  debug: boolean;
  resetVersion: number;
  telemetry: Telemetry;
  ready: () => void;
  start: () => void;
  pause: () => void;
  reset: () => void;
  fail: () => void;
  toggleDebug: () => void;
  publish: (telemetry: Telemetry) => void;
}
const initialTelemetry = (): Telemetry => ({ speed: 0, grounded: true, progress: 0, x: 0, y: 0, z: 12 });
export const createGameStore = () => createStore<GameState>((set, get) => ({
  status: 'loading', debug: false, resetVersion: 0, telemetry: initialTelemetry(),
  ready: () => { if (get().status === 'loading') set({ status: 'ready' }); },
  start: () => { if (get().status === 'ready' || get().status === 'paused') set({ status: 'running' }); },
  pause: () => { if (get().status === 'running') set({ status: 'paused' }); },
  reset: () => {
    if (get().status === 'loading' || get().status === 'error') return;
    set(state => ({ resetVersion: state.resetVersion + 1, telemetry: initialTelemetry(), status: state.status === 'running' ? 'running' : 'ready' }));
  },
  fail: () => set({ status: 'error' }),
  toggleDebug: () => set(state => ({ debug: !state.debug })),
  publish: telemetry => {
    const previous = get().telemetry;
    if (previous.speed === telemetry.speed && previous.grounded === telemetry.grounded && previous.progress === telemetry.progress && previous.x === telemetry.x && previous.y === telemetry.y && previous.z === telemetry.z) return;
    set({ telemetry });
  },
}));
