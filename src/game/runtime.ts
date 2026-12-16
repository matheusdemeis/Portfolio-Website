import { Vector3 } from 'three';
import type { SnowboardController } from './controller';
import { GameInput } from './input';
import { createGameStore } from '../state/gameState';

/** Mutable engine instance, owned by one mounted experience, outside React state. */
export class GameRuntime {
  readonly input = new GameInput();
  readonly store = createGameStore();
  readonly renderPosition = new Vector3();
  controller: SnowboardController | null = null;
  cameraEpoch = 0;
  attach(controller: SnowboardController) { this.controller = controller; }
  detach() { this.controller = null; }
  resetCamera() { this.cameraEpoch++; }
}
export const createRuntime = () => new GameRuntime();
