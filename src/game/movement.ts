import { GAME } from './config';
import type { Surface } from '../world/terrain';

export interface MovementInput { steer: number; push: boolean; slow: boolean; brake: boolean; jump: boolean }
export interface Motion { speed: number; heading: number; vx: number; vy: number; vz: number; grounded: boolean }
export const createMotion = (): Motion => ({ speed: 0, heading: 0, vx: 0, vy: 0, vz: 0, grounded: false });
export const damping = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

/** Mutates a small simulation record; no React updates or allocations per step. */
export function advanceMotion(state: Motion, input: MovementInput, surface: Surface, finish: boolean, dt: number): void {
  const response = GAME.steeringResponse * (state.grounded ? 1 : 0.3);
  state.heading += (input.steer * GAME.maxHeading - state.heading) * damping(response, dt);
  const fx = Math.sin(state.heading), fz = Math.cos(state.heading);
  if (state.grounded) {
    const downhill = GAME.gravity * surface.ny * (surface.nx * fx + surface.nz * fz);
    const push = input.push && state.speed < GAME.pushSpeed ? GAME.pushAcceleration : 0;
    const brake = input.brake ? GAME.brakeDeceleration : input.slow ? GAME.slowDeceleration : 0;
    const resistance = GAME.rollingResistance + GAME.airDrag * state.speed * state.speed;
    state.speed = Math.max(0, Math.min(GAME.maxSpeed, state.speed + (downhill + push - resistance - brake - (finish ? GAME.finishDeceleration : 0)) * dt));
    const grip = damping(GAME.grip, dt);
    state.vx += (fx * state.speed - state.vx) * grip;
    state.vz += (fz * state.speed - state.vz) * grip;
    // A brake can hold still on a slope, without residual lateral creeping.
    if (state.speed === 0) state.vx = state.vz = 0;
    state.vy = -(surface.nx * state.vx + surface.nz * state.vz) / surface.ny;
    if (input.jump) { state.vy = GAME.jumpSpeed; state.grounded = false; }
  } else {
    state.vy = Math.max(-35, state.vy - GAME.gravity * dt);
  }
}
