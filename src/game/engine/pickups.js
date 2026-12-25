import { SCORE, SPARK } from '../../constants';
import { overlaps } from './collision';
import { GAME_EVENTS } from './events';

/** Lights a checkpoint lantern and moves the respawn point to it. */
export function updateCheckpoints(g, emit) {
  for (const cp of g.level.checkpoints) {
    if (cp.lit || !overlaps(g.player, cp)) continue;
    cp.lit = true;
    g.spawn = { x: cp.x - 4, y: cp.y };
    emit(GAME_EVENTS.checkpoint);
  }
}

/** Seeds score points and refill the lantern's sparks. */
export function collectSeeds(g, emit) {
  for (const seed of g.level.seeds) {
    if (seed.taken || !overlaps(g.player, seed)) continue;
    seed.taken = true;
    g.score += SCORE.seed;
    g.sparks = Math.min(SPARK.max, g.sparks + 1);
    emit(GAME_EVENTS.seed);
  }
}

/** Hearts give an extra life. Once taken they stay gone until the stage restarts. */
export function collectHearts(g, emit) {
  for (const heart of g.level.hearts) {
    if (heart.taken || !overlaps(g.player, heart)) continue;
    heart.taken = true;
    g.lives += 1;
    emit(GAME_EVENTS.extraLife);
  }
}
