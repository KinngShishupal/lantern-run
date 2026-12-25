// Per-world data: name, color theme, boss arena and boss configuration.
//
// Boss attacks (all optional):
//   charge   { every, windup, speed }  telegraphed dash; dizzy after hitting a wall
//   slam     true                      landing sends shockwaves along the ground
//   jumpAim  true                      jumps leap toward the player
//   shot     'aim' | 'spread' | 'rain' | 'burst', or a list used in turn
//   minions  { kind: 'beetle' | 'moth' | 'fish', every, max }
//   phase2   overrides merged in when the boss drops to half health
//   phase3   { at, banner, ...overrides } a final phase at `at` hp
//   fireTrail true                     charges leave burning ground behind
//   look     'ember' | 'angler' | 'crow'  special art; 'ember' also sheds embers and meteors
//   diveSpeed, riseSpeed, burstSpeed    slower dives, climbs and bursts, e.g. underwater
//   holdFireRange                       won't shoot while the player is this close
//
// `water: true` makes every stage in the world a swimming stage.
// `rain: [level 1, 2, 3, boss]` makes them rainy, from 0 (drizzle) to 1 (downpour).
// `firstLevel` picks the difficulty its levels start at, if not counting on from
// the world before. `levelHint` and `bossHint` show under the stage title.

export const WORLDS = [
  {
    name: 'Night Garden',
    arena: 'garden',
    theme: { sky: '#2B2350', hillFar: '#3A2F66', hillNear: '#4B3C7C', moss: '#6FA35A' },
    boss: {
      name: 'Beetle Baron', type: 'ground', color: '#E4572E', dark: '#9E3A1E',
      w: 84, h: 60, hp: 4, speed: 80,
      charge: { every: 3.4, windup: 0.8, speed: 360 },
      phase2: {
        speed: 100,
        charge: { every: 2.6, windup: 0.6, speed: 420 },
        minions: { kind: 'beetle', every: 4.5, max: 3 },
      },
    },
  },
  {
    name: 'Misty Marsh',
    arena: 'marsh',
    theme: { sky: '#1E3946', hillFar: '#28495A', hillNear: '#335D6E', moss: '#8DBF6A' },
    boss: {
      name: 'Bog Toad', type: 'ground', color: '#5E9E6B', dark: '#34603E',
      w: 90, h: 64, hp: 4, speed: 60, jumpEvery: 2.6, jumpPower: 760, slam: true,
      phase2: { jumpEvery: 2.1, jumpAim: true, shootEvery: 3.2, shot: 'spread', shotSpeed: 180 },
    },
  },
  {
    name: 'Moonlit Ridge',
    arena: 'ridge',
    theme: { sky: '#3A1F3D', hillFar: '#4F294D', hillNear: '#65345F', moss: '#C9A94A' },
    boss: {
      name: 'Moth Queen', type: 'fly', color: '#B79CEB', dark: '#6D52A8',
      w: 92, h: 50, hp: 6, speed: 90, hoverY: 90, swoopEvery: 3.2,
      shootEvery: 2.4, shot: 'rain',
      phase2: {
        swoopEvery: 2.4, slam: true, shootEvery: 2.0, shot: ['rain', 'burst'],
        minions: { kind: 'moth', every: 5, max: 2 },
      },
    },
  },
  {
    name: 'Ember Hollow',
    arena: 'hollow',
    theme: { sky: '#3B1E1A', hillFar: '#522A22', hillNear: '#6A352A', moss: '#E08A3C' },
    boss: {
      name: 'Ember King', type: 'ground', color: '#D94A2B', dark: '#7A2616', look: 'ember',
      w: 96, h: 70, hp: 7, speed: 95, jumpEvery: 3.0, jumpPower: 700, slam: true,
      shootEvery: 1.8, shot: 'aim', shotSpeed: 240,
      phase2: {
        speed: 115, shootEvery: 1.5, shot: ['spread', 'rain'],
        charge: { every: 4, windup: 0.7, speed: 400 },
      },
      phase3: {
        at: 2, banner: 'unleashes the inferno!',
        speed: 130, shootEvery: 1.2, fireTrail: true,
        charge: { every: 3, windup: 0.55, speed: 460 },
      },
    },
  },
  {
    name: 'Moonwater Lake',
    arena: 'deep',
    water: true,
    firstLevel: 1,
    levelHint: 'Tap or hold Jump to swim up',
    bossHint: 'Swim above it and sink onto its head',
    theme: { sky: '#0F3D5C', hillFar: '#164E70', hillNear: '#1E6185', moss: '#E3CE94', underwater: true },
    boss: {
      name: 'Abyss Angler', type: 'fly', color: '#4A8FA3', dark: '#1D4254', look: 'angler',
      w: 96, h: 58, hp: 6, speed: 70, hoverY: 110, swoopEvery: 3.6, diveSpeed: 210, riseSpeed: 120,
      shootEvery: 3, shot: 'aim', shotSpeed: 140, holdFireRange: 190,
      phase2: {
        swoopEvery: 3, slam: true, shootEvery: 3.2, shot: ['spread', 'burst'], burstSpeed: 120,
        minions: { kind: 'fish', every: 6, max: 2 },
      },
    },
  },
  {
    name: 'Thunder Peak',
    arena: 'peak',
    rain: [0.2, 0.55, 1, 1],
    firstLevel: 8,
    levelHint: 'Wet ground is slippery. Run when it glows: lightning!',
    theme: { sky: '#232B3A', hillFar: '#2F3A4D', hillNear: '#3C4A60', moss: '#5F8F73', rainy: true },
    boss: {
      name: 'Storm Crow', type: 'fly', color: '#6474A0', dark: '#414E78', look: 'crow',
      w: 92, h: 52, hp: 6, speed: 85, hoverY: 95, swoopEvery: 3.4,
      shootEvery: 3, shot: 'aim', shotSpeed: 190,
      // Enraging also wakes the arena's lightning
      phase2: { swoopEvery: 2.8, shootEvery: 3, shot: ['rain', 'spread'], shotSpeed: 180 },
    },
  },
];
