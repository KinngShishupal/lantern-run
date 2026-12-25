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
    // Sets the difficulty. Counts up across worlds unless the world says otherwise
    number: (world.firstLevel ?? w * LEVELS_PER_WORLD + 1) + l,
    rain: world.rain?.[l] ?? null,
    label: `World ${w + 1}-${l + 1}`,
    name: world.name,
    hint: world.levelHint ?? null,
  })),
  { kind: 'boss', world: w, label: `World ${w + 1} boss`, name: world.boss.name,
    rain: world.rain?.[LEVELS_PER_WORLD] ?? null,
    hint: world.bossHint ?? 'Jump on its head' },
]);

export const isLastStage = (index) => index === STAGES.length - 1;

function buildLayout(stage, world) {
  if (stage.kind === 'boss') return buildBossArena(world);
  if (world.water) return generateWaterLevel(stage.number);
  return generateLevel(stage.number, { storm: !!world.rain });
}

/** Builds a fresh, playable copy of the stage at `index`. */
export function buildStage(index) {
  const stage = STAGES[index];
  const world = WORLDS[stage.world];
  return instantiateLevel(buildLayout(stage, world), world.theme, stage.rain);
}
