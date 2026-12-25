// Underwater levels: the same seeded-chunk idea as generateLevel, but built
// for swimming. Every chunk starts and ends on the lake bed, and every gap is
// at least MIN_GAP tall (the player is 30).

import { COLORS, GROUND_THICKNESS, GROUND_Y } from '../../constants';
import { createRandom } from './random';

const LAST_LEVEL = 3;
const START_RUN = 400;
const FINISH_RUN = 460;
const GOAL_INSET = 120;
const CHECKPOINT_INSET = 60;
const MIN_GAP = 125;

/** Chunks unlocked at each water level. Repeats weight the pick. */
const CHUNK_UNLOCKS = [
  [1, ['reef', 'gates', 'jellies', 'trench', 'urchins']],
  [2, ['downCurrent', 'upCurrent', 'gates']],
  [3, ['school', 'jellies', 'downCurrent']],
];

/** Builds the layout of underwater level `n` (1-based). */
export function generateWaterLevel(n) {
  const r = createRandom(n * 6271 + 97);
  const d = (n - 1) / (LAST_LEVEL - 1); // difficulty 0..1
  const between = (a, b) => Math.round(a + r() * (b - a));

  const L = { solids: [], spikes: [], seeds: [], beetles: [], flyers: [], currents: [] };
  let x = 0; // build cursor

  const ground = (len) => {
    L.solids.push({ x, y: GROUND_Y, w: len, h: GROUND_THICKNESS, kind: 'ground' });
    x += len;
  };
  const coral = (cx, y, w, h) => L.solids.push({ x: cx, y, w, h, kind: 'coral' });
  const seedArc = (sx, y, count, height = 40) => {
    for (let i = 0; i < count; i++) {
      const k = count > 1 ? i / (count - 1) : 0.5;
      L.seeds.push([Math.round(sx + i * 42), Math.round(y - Math.sin(k * Math.PI) * height)]);
    }
  };
  const fish = (min, max, baseY, speed = 60 + 40 * d) =>
    L.flyers.push({ kind: 'fish', min, max, baseY, amp: 18, speed });
  const jelly = (jx, y) =>
    L.flyers.push({ kind: 'jelly', x: jx, y, min: 70, max: 310, speed: 55 + 35 * d });

  const chunks = {
    // Open water with a passing fish
    reef() {
      const s = x, len = between(420, 520);
      ground(len);
      fish(s + 60, s + len - 60, between(170, 270));
      seedArc(s + len / 2 - 84, 200, 5);
    },
    // Coral pillars with a gap to swim through
    gates() {
      const s = x, gap = Math.max(MIN_GAP, 165 - 35 * d);
      ground(620);
      for (const dx of [170, 430]) {
        const top = between(50, GROUND_Y - gap - 50);
        coral(s + dx, 0, 60, top);
        coral(s + dx, top + gap, 60, GROUND_Y - top - gap);
        L.seeds.push([s + dx + 22, Math.round(top + gap / 2 - 8)]);
      }
    },
    // Jellyfish bobbing up and down: time your way past
    jellies() {
      const s = x, count = d > 0.4 ? 3 : 2, spacing = 170;
      ground(260 + count * spacing);
      for (let i = 0; i < count; i++) {
        jelly(s + 170 + i * spacing, i % 2 ? 270 : 90);
        L.seeds.push([s + 170 + i * spacing + 75, 190]);
      }
    },
    // The lake bed drops away: don't sink
    trench() {
      const s = x, len = between(280, 320 + 100 * d);
      x += len;
      seedArc(s + len / 2 - 84, 230, 5, 60);
      if (d > 0.4) fish(s + 20, s + len - 20, 170);
      ground(260);
    },
    // Urchins below, coral above: keep to the middle
    urchins() {
      const s = x;
      ground(520);
      L.spikes.push({ x: s + 160, w: between(150, 180 + 20 * d) });
      coral(s + 190, 0, 120, Math.round(90 + 30 * d));
      seedArc(s + 185, 250, 4, 20);
    },
    // Water pouring down onto urchins: enter high and swim across
    downCurrent() {
      const s = x, w = Math.round(70 + 25 * d);
      ground(500);
      L.currents.push({ x: s + 200, y: 0, w, h: GROUND_Y, push: 700 });
      L.spikes.push({ x: s + 195, w: w + 10 });
      L.seeds.push([s + 200 + w / 2 - 8, 90], [s + 340, 180]);
    },
    // A rising current that lifts you over a tall wall
    upCurrent() {
      const s = x;
      ground(560);
      L.currents.push({ x: s + 150, y: 0, w: 90, h: GROUND_Y, push: -900 });
      coral(s + 250, 140, 110, GROUND_Y - 140);
      L.seeds.push([s + 187, 200], [s + 187, 130], [s + 297, 80]);
    },
    // Three fish at different depths
    school() {
      const s = x;
      ground(640);
      [110, 200, 290].forEach((y, i) => fish(s + 80 + i * 40, s + 560 - i * 40, y, 70 + i * 15));
      seedArc(s + 236, 160, 5);
    },
  };

  const pool = CHUNK_UNLOCKS.filter(([min]) => n >= min).flatMap(([, names]) => names);
  const count = 7 + n * 2;
  const checkpointAfter = [Math.floor(count / 3), Math.floor((count * 2) / 3)];
  const checkpoints = [];
  let prev = null;

  ground(START_RUN);
  for (let i = 0; i < count; i++) {
    let chunk;
    do {
      chunk = pool[Math.floor(r() * pool.length)];
    } while (chunk === prev);
    prev = chunk;
    chunks[chunk]();
    if (checkpointAfter.includes(i)) checkpoints.push(x - CHECKPOINT_INSET);
  }
  ground(FINISH_RUN);

  return {
    ...L,
    width: x,
    start: { x: 60, y: 300 },
    checkpoints,
    goalX: x - GOAL_INSET,
    boss: null,
    water: true,
    ambient: { colors: [COLORS.bubble] },
  };
}
