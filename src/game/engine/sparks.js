// The thrown lantern: it spins through the air, defeats small enemies and
// shatters on walls, embers and bosses. Each throw costs one spark, and
// sparks only come from throw powers.

import { COLORS, GROUND_Y, SCORE, SPARK } from '../../constants';
import { overlaps } from './collision';
import { spawnParticles } from './effects';
import { GAME_EVENTS } from './events';

const SPARK_COLORS = [COLORS.glow, COLORS.flameCore, COLORS.paper];

/** Throws the lantern on a fresh press, if a spark is left and it's back in hand. */
export function throwSparks(g, input, dt, emit) {
  const pressed = input.throw && !input.throwHeldLast;
  input.throwHeldLast = input.throw;
  const p = g.player;
  if (p.throwTimer > 0) p.throwTimer -= dt;
  if (!pressed || g.sparks <= 0 || p.throwTimer > 0) return;

  g.sparks -= 1;
  p.throwTimer = SPARK.cooldown;
  g.level.sparks.push({
    x: p.x + p.w / 2 - SPARK.size / 2,
    y: p.y + SPARK.throwHeight,
    w: SPARK.size,
    h: SPARK.size,
    vx: p.facing * SPARK.speed,
    life: SPARK.life,
    angle: 0,
  });
  emit(GAME_EVENTS.throwSpark);
}

function burst(g, s, count) {
  spawnParticles(g, {
    x: s.x + s.w / 2, y: s.y + s.h / 2, count, speed: 160, life: 0.45, size: 5, gravity: 300, colors: SPARK_COLORS,
  });
}

/** Defeats the first small enemy `s` touches. */
function hitEnemy(g, s, emit) {
  const { beetles, flyers, hoppers, bats, spitters } = g.level;
  const targets = [
    [beetles, SCORE.beetle],
    [flyers], // moths, fish and jellyfish score by kind
    [hoppers, SCORE.hopper],
    [bats, SCORE.bat],
    [spitters, SCORE.spitter],
  ];
  for (const [enemies, points] of targets) {
    const enemy = enemies.find((e) => !e.dead && e.kind !== 'ember' && overlaps(s, e));
    if (!enemy) continue;
    enemy.dead = true;
    g.score += points ?? SCORE[enemy.kind];
    emit(GAME_EVENTS.sparkHit);
    return true;
  }
  return false;
}

function isBlocked(g, s) {
  const { solids, flyers, boss } = g.level;
  return (
    s.y + s.h > GROUND_Y ||
    solids.some((solid) => !solid.off && overlaps(s, solid)) ||
    flyers.some((f) => !f.dead && f.kind === 'ember' && overlaps(s, f)) ||
    (!!boss && !boss.dead && overlaps(s, boss))
  );
}

export function updateSparks(g, dt, emit) {
  const list = g.level.sparks;
  for (let i = list.length - 1; i >= 0; i--) {
    const s = list[i];
    s.x += s.vx * dt;
    s.life -= dt;
    s.angle += Math.sign(s.vx) * SPARK.spin * dt;
    const hit = hitEnemy(g, s, emit);
    if (!hit && s.life > 0 && !isBlocked(g, s)) continue;
    burst(g, s, hit ? 14 : 5);
    list.splice(i, 1);
  }
}
