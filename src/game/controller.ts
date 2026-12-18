import type { RapierContext } from '@react-three/rapier';
import { GAME, PLAYER_CLEARANCE, TERRAIN } from './config';
import { advanceMotion, createMotion, type MovementInput } from './movement';
import { sampleSurface, type TerrainData } from '../world/terrain';
type World = RapierContext['world'];
type Rapier = RapierContext['rapier'];

/** Arcade speed/steering with Rapier swept capsule collision resolution. */
export class SnowboardController {
  readonly motion = createMotion();
  readonly position = { x: 0, y: 0, z: 0 };
  readonly previous = { x: 0, y: 0, z: 0 };
  readonly surface = { height: 0, nx: 0, ny: 1, nz: 0 };
  readonly body: ReturnType<World['createRigidBody']>;
  readonly collider: ReturnType<World['createCollider']>;
  private readonly character: ReturnType<World['createCharacterController']>;
  private readonly desired = { x: 0, y: 0, z: 0 };
  resetCount = 0;

  constructor(private world: World, rapier: Rapier, private terrain: TerrainData) {
    this.body = world.createRigidBody(rapier.RigidBodyDesc.kinematicPositionBased());
    this.collider = world.createCollider(rapier.ColliderDesc.capsule(GAME.colliderHalfHeight, GAME.colliderRadius).setFriction(0).setRestitution(0), this.body);
    this.character = world.createCharacterController(GAME.collisionOffset);
    this.character.setMaxSlopeClimbAngle(Math.PI / 3);
    this.character.setMinSlopeSlideAngle(Math.PI / 2);
    this.character.disableAutostep();
    this.character.setSlideEnabled(true);
    this.reset();
  }

  reset() {
    sampleSurface(this.terrain, GAME.spawn.x, GAME.spawn.z, this.surface);
    Object.assign(this.motion, createMotion(), { grounded: true });
    Object.assign(this.position, { x: GAME.spawn.x, y: this.surface.height + PLAYER_CLEARANCE + GAME.collisionOffset * 2, z: GAME.spawn.z });
    Object.assign(this.previous, this.position);
    this.body.setTranslation(this.position, true);
    this.body.setNextKinematicTranslation(this.position);
    this.world.propagateModifiedBodyPositionsToColliders();
    this.world.updateSceneQueries();
    this.resetCount++;
  }

  step(input: MovementInput) {
    Object.assign(this.previous, this.position);
    sampleSurface(this.terrain, this.position.x, this.position.z, this.surface);
    const jumping = this.motion.grounded && input.jump;
    advanceMotion(this.motion, input, this.surface, this.position.z >= TERRAIN.finishZ, GAME.step);
    if (this.motion.grounded && this.motion.vy <= 0.6) this.character.enableSnapToGround(GAME.groundSnap);
    else this.character.disableSnapToGround();
    this.desired.x = this.motion.vx * GAME.step;
    this.desired.z = this.motion.vz * GAME.step;
    this.desired.y = (this.motion.vy - (this.motion.grounded ? GAME.groundStick : 0)) * GAME.step;
    this.character.computeColliderMovement(this.collider, this.desired);
    const movement = this.character.computedMovement();
    const grounded = !jumping && this.character.computedGrounded();
    const requested = Math.hypot(this.desired.x, this.desired.z);
    const actual = Math.hypot(movement.x, movement.z);
    // Remove momentum blocked by a trunk or boundary; do not build speed against walls.
    if (requested > 0.001 && actual < requested * 0.8) {
      this.motion.speed = Math.min(this.motion.speed, actual / GAME.step);
      this.motion.vx = movement.x / GAME.step;
      this.motion.vz = movement.z / GAME.step;
    }
    this.position.x += movement.x;
    this.position.y += movement.y;
    this.position.z += movement.z;
    if (grounded && !this.motion.grounded) this.motion.vy = 0;
    this.motion.grounded = grounded;
    this.body.setNextKinematicTranslation(this.position);
    if (!Number.isFinite(this.position.y) || this.position.y < -20 || Math.abs(this.position.x) > TERRAIN.width / 2 + 2 || this.position.z > TERRAIN.maxZ || this.position.z < TERRAIN.minZ) this.reset();
  }

  dispose() {
    this.world.removeCharacterController(this.character);
    this.world.removeRigidBody(this.body);
  }
}
