// Underwater movement: stroke upward, sink gently, and get pushed by currents.

import { WATER } from '../../constants';
import { overlaps } from './collision';
import { GAME_EVENTS } from './events';

/** Tapping jump is a swim stroke; holding it keeps stroking. */
export function applySwimInput(p, input, dt, emit) {
  const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  if (dir !== 0) p.facing = dir;
  p.vx += (dir * WATER.moveSpeed - p.vx) * Math.min(1, WATER.acceleration * dt);

  const pressed = input.jump && !input.jumpHeldLast;
  input.jumpHeldLast = input.jump;
  p.swimming = true;
  p.strokeTimer = Math.max(0, p.strokeTimer - dt);
  if (pressed || (input.jump && p.strokeTimer <= 0)) {
    p.vy = -WATER.strokeVelocity;
    p.strokeTimer = WATER.strokeRepeat;
    emit(GAME_EVENTS.swim);
  }
  p.vy = Math.min(WATER.sinkSpeed, p.vy + WATER.gravity * dt);
}

/** Currents carry the player up (push < 0) or down (push > 0). */
export function applyCurrents(p, currents, dt) {
  for (const c of currents) {
    c.t += dt;
    if (!overlaps(p, c)) continue;
    p.vy += c.push * dt;
    p.vy = Math.max(-WATER.currentSpeed, Math.min(WATER.currentSpeed, p.vy));
  }
}

/** Nobody swims out of the lake. */
export function keepBelowSurface(p) {
  if (p.y >= WATER.surfaceY) return;
  p.y = WATER.surfaceY;
  p.vy = Math.max(0, p.vy);
}
