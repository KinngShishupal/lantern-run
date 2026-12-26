import {
  BAT_SIZE,
  BEETLE_SIZE,
  CHECKPOINT_SIZE,
  EMBER_SIZE,
  FISH_SIZE,
  GOAL_SIZE,
  GROUND_Y,
  HEART_SIZE,
  HOPPER_SIZE,
  JELLY_SIZE,
  MOTH_SIZE,
  SEED_SIZE,
  SPIKE_HEIGHT,
  SPITTER_SIZE,
  THROW_POWER_SIZE,
  VENT_WIDTH,
  WHEEL_SIZE,
} from '../../constants';

/** Evenly spaced parallax hills whose radii cycle through a few sizes. */
function makeHills(worldWidth, start, spacing, baseRadius, step, variants) {
  const hills = [];
  for (let x = start; x < worldWidth + 300; x += spacing) {
    hills.push({ x, r: baseRadius + (Math.round(x / spacing) % variants) * step });
  }
  return hills;
}

function instantiateSolid(s) {
  if (s.kind === 'crumble') return { ...s, dir: 1, homeY: s.y, state: 'solid', timer: 0, vy: 0, off: false };
  if (s.kind === 'mushroom') return { ...s, dir: 1, squash: 0 };
  return { ...s, dir: 1 };
}

const FLYER_SIZES = { moth: MOTH_SIZE, fish: FISH_SIZE, ember: EMBER_SIZE, jelly: JELLY_SIZE };

function instantiateFlyer(f, i) {
  const base = { ...f, ...FLYER_SIZES[f.kind], dir: 1, t: i * 1.3, dead: false };
  return f.baseY != null ? { ...base, x: f.min, y: f.baseY } : { ...base, y: f.y ?? f.min };
}

/**
 * Throw powers per stage. The part of the stage between `from` and `to` (as
 * fractions of its width) is split evenly, and each stretch hides one.
 */
const LEVEL_POWERS = { count: 3, from: 0.1, to: 0.9 };
const BOSS_POWERS = { count: 2, from: 0, to: 1 };

/**
 * Swaps random seeds for throw powers, somewhere new on every visit. Seeds are
 * always within reach, so the powers are too.
 */
function hideThrowPowers(seeds, def) {
  const { count, from, to } = def.boss ? BOSS_POWERS : LEVEL_POWERS;
  const stretch = (def.width * (to - from)) / count;
  const spots = Array.from({ length: count }, (_, i) => {
    const start = def.width * from + i * stretch;
    const nearby = seeds.filter((s) => s.x >= start && s.x < start + stretch);
    return nearby[Math.floor(Math.random() * nearby.length)];
  }).filter(Boolean);
  const inset = (THROW_POWER_SIZE - SEED_SIZE) / 2;
  return {
    seeds: seeds.filter((s) => !spots.includes(s)),
    throwPowers: spots.map((s) => ({
      x: s.x - inset, y: s.y - inset, w: THROW_POWER_SIZE, h: THROW_POWER_SIZE, t: 0, taken: false,
    })),
  };
}

/** Turns a level definition into fresh, mutable game objects. */
export function instantiateLevel(def, theme) {
  const { goalX } = def;
  const allSeeds = def.seeds.map(([x, y]) => ({ x, y, w: SEED_SIZE, h: SEED_SIZE, taken: false }));
  return {
    width: def.width,
    theme,
    start: { ...def.start },
    checkpoints: (def.checkpoints ?? []).map((x) => ({
      x, y: GROUND_Y - CHECKPOINT_SIZE.h, ...CHECKPOINT_SIZE, lit: false,
    })),
    solids: def.solids.map(instantiateSolid),
    spikes: def.spikes.map((s) => ({ x: s.x, y: GROUND_Y - SPIKE_HEIGHT, w: s.w, h: SPIKE_HEIGHT })),
    ...hideThrowPowers(allSeeds, def), // seeds and throwPowers
    hearts: (def.hearts ?? []).map(([x, y]) => ({ x, y, w: HEART_SIZE, h: HEART_SIZE, taken: false })),
    beetles: def.beetles.map((b) => ({
      ...b, y: GROUND_Y - BEETLE_SIZE.h, ...BEETLE_SIZE, dir: 1, dead: false,
    })),
    flyers: def.flyers.map(instantiateFlyer),
    hoppers: (def.hoppers ?? []).map((h, i) => ({
      ...h, y: GROUND_Y - HOPPER_SIZE.h, ...HOPPER_SIZE,
      dir: 1, vx: 0, vy: 0, onGround: true, timer: 0.5 + i * 0.4, dead: false,
    })),
    bats: (def.bats ?? []).map((b, i) => ({
      ...b, ...BAT_SIZE, homeX: b.x, homeY: b.y,
      dir: 1, mode: 'perch', cooldown: 0, t: i * 0.7, dead: false,
    })),
    spitters: (def.spitters ?? []).map((s, i) => ({
      ...s, y: GROUND_Y - SPITTER_SIZE.h, ...SPITTER_SIZE,
      facing: -1, timer: 1 + i * 0.6, mouth: 0, dead: false,
    })),
    vents: (def.vents ?? []).map((v) => ({
      x: v.x, y: GROUND_Y - 6, w: VENT_WIDTH, h: 6, t: v.offset, phase: 'idle', dormant: !!v.dormant,
    })),
    wheels: (def.wheels ?? []).map((w) => ({
      ...w,
      x: w.cx + Math.cos(w.angle) * w.radius - WHEEL_SIZE / 2,
      y: w.cy + Math.sin(w.angle) * w.radius - WHEEL_SIZE / 2,
      w: WHEEL_SIZE,
      h: WHEEL_SIZE,
    })),
    goal: goalX != null ? { x: goalX, y: GROUND_Y - GOAL_SIZE.h, ...GOAL_SIZE } : null,
    boss: def.boss,
    shots: [],
    sparks: [],
    shockwaves: [],
    firePatches: [],
    particles: [],
    ambient: def.ambient ?? null,
    lava: !!def.lava,
    water: !!def.water,
    currents: (def.currents ?? []).map((c) => ({ ...c, t: 0 })),
    hillsFar: makeHills(def.width, 150, 520, 200, 70, 2),
    hillsNear: makeHills(def.width, 350, 560, 150, 40, 3),
  };
}
