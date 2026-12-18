import type { MovementInput } from './movement';
const codes = new Set(['KeyW', 'ArrowUp', 'KeyA', 'ArrowLeft', 'KeyD', 'ArrowRight', 'KeyS', 'ArrowDown', 'ShiftLeft', 'ShiftRight', 'Space', 'KeyR', 'Escape']);

export class GameInput {
  private held = new Set<string>();
  private jumpQueued = false;
  readonly value: MovementInput = { steer: 0, push: false, slow: false, brake: false, jump: false };
  press(code: string) {
    if (!codes.has(code)) return false;
    if (code === 'Space' && !this.held.has(code)) this.jumpQueued = true;
    this.held.add(code);
    return true;
  }
  release(code: string) { this.held.delete(code); }
  clear() { this.held.clear(); this.jumpQueued = false; this.read(); }
  private has(a: string, b: string) { return this.held.has(a) || this.held.has(b); }
  read(): MovementInput {
    // The camera looks downhill along +Z: screen-left is world +X.
    this.value.steer = Number(this.has('KeyA', 'ArrowLeft')) - Number(this.has('KeyD', 'ArrowRight'));
    this.value.push = this.has('KeyW', 'ArrowUp');
    this.value.slow = this.has('KeyS', 'ArrowDown');
    this.value.brake = this.has('ShiftLeft', 'ShiftRight');
    this.value.jump = this.jumpQueued;
    this.jumpQueued = false;
    return this.value;
  }
}

/** Only the focused game surface owns movement keys; DOM controls keep normal behavior. */
export function bindGameplayInput(surface: HTMLElement, input: GameInput, reset: () => void, pause: () => void) {
  const clear = () => { input.clear(); pause(); };
  const keydown = (event: KeyboardEvent) => {
    if (event.target !== surface || event.ctrlKey || event.metaKey || event.altKey) return;
    if (!input.press(event.code)) return;
    event.preventDefault();
    if (!event.repeat && event.code === 'KeyR') { input.clear(); reset(); }
    if (event.code === 'Escape') clear();
  };
  const keyup = (event: KeyboardEvent) => { input.release(event.code); };
  const visibility = () => { if (document.hidden) clear(); };
  surface.addEventListener('keydown', keydown);
  surface.addEventListener('blur', clear);
  window.addEventListener('keyup', keyup);
  window.addEventListener('blur', clear);
  document.addEventListener('visibilitychange', visibility);
  return () => {
    input.clear();
    surface.removeEventListener('keydown', keydown);
    surface.removeEventListener('blur', clear);
    window.removeEventListener('keyup', keyup);
    window.removeEventListener('blur', clear);
    document.removeEventListener('visibilitychange', visibility);
  };
}
