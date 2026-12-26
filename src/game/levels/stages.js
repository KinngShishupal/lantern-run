// Every world has 3 levels and a boss.

import { WORLDS } from '../../constants';
import { buildBossArena } from './bossArena';
import { generateLevel } from './generateLevel';
import { generateWaterLevel } from './generateWaterLevel';
import { instantiateLevel } from './instantiateLevel';

const LEVELS_PER_WORLD = 3;

export const STAGES = WORLDS.flatMap((world, w) => [
  ...Array.from({ length: LEVELS_PER_WORLD }, (_, l) => ({
    kind: 'level',
    world: w,
    // Water levels are numbered on their own; the rest count up across worlds
    number: world.water ? l + 1 : w * LEVELS_PER_WORLD + l + 1,
    label: `World ${w + 1}-${l + 1}`,
    name: world.name,
    hint: world.water ? 'Tap or hold Jump to swim up' : null,
  })),
  { kind: 'boss', world: w, label: `World ${w + 1} boss`, name: world.boss.name,
    hint: world.water ? 'Swim above it and sink onto its head' : 'Jump on its head' },
]);

export const isLastStage = (index) => index === STAGES.length - 1;

/** Builds a fresh, playable copy of the stage at `index`. */
export function buildStage(index) {
  const stage = STAGES[index];
  const world = WORLDS[stage.world];
  const generate = world.water ? generateWaterLevel : generateLevel;
  const def = stage.kind === 'boss' ? buildBossArena(world) : generate(stage.number);
  return instantiateLevel(def, world.theme);
}
