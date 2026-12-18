/** Metres, seconds, radians. Keep gameplay tuning independent from rendering. */
export const GAME = {
  step: 1 / 60,
  maxFrameDelta: 0.1,
  gravity: 22,
  maxSpeed: 18,
  pushAcceleration: 7,
  pushSpeed: 7,
  rollingResistance: 0.32,
  airDrag: 0.012,
  slowDeceleration: 7,
  brakeDeceleration: 15,
  finishDeceleration: 4.5,
  steeringResponse: 4.5,
  maxHeading: 1.22,
  grip: 7,
  jumpSpeed: 7,
  groundStick: 0.6,
  groundSnap: 0.28,
  colliderRadius: 0.35,
  colliderHalfHeight: 0.45,
  collisionOffset: 0.025,
  spawn: { x: 0, z: 12 },
  hudInterval: 0.1,
  camera: { height: 6, distance: 10, lookAhead: 7, damping: 4, clearance: 2.2 },
} as const;

export const TERRAIN = {
  seed: 1701,
  width: 80,
  minZ: -16,
  maxZ: 264,
  cellSize: 2,
  startHeight: 42,
  slopeStart: 24,
  slopeEnd: 208,
  grade: 0.24,
  rideHalfWidth: 35,
  finishZ: 214,
  endZ: 250,
  ramp: { x: 0, startZ: 116, peakZ: 122, endZ: 126, halfWidth: 4, height: 2.6 },
} as const;

export const PLAYER_CLEARANCE = GAME.colliderHalfHeight + GAME.colliderRadius;
