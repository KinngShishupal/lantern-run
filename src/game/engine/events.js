// Events the engine emits so other layers (audio, analytics...) can react
// without the simulation depending on them.

export const GAME_EVENTS = {
  jump: 'jump',
  doubleJump: 'doubleJump',
  glide: 'glide',
  swim: 'swim',
  throwPower: 'throwPower',
  throwSpark: 'throwSpark',
  sparkHit: 'sparkHit',
  seed: 'seed',
  extraLife: 'extraLife',
  checkpoint: 'checkpoint',
  stomp: 'stomp',
  bounce: 'bounce',
  bossSlam: 'bossSlam',
  bossEnraged: 'bossEnraged',
  hurt: 'hurt',
  stageCleared: 'stageCleared',
  gameOver: 'gameOver',
  revived: 'revived',
  stageStarted: 'stageStarted',
};
