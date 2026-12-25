// Physics tuning, in world units per second.

export const GRAVITY = 1800;
/** Extra gravity while rising with jump released, for variable jump height. */
export const SHORT_HOP_GRAVITY_MULTIPLIER = 2.2;
export const MOVE_SPEED = 230;
export const ACCELERATION = 12;
export const JUMP_VELOCITY = 640;
/** Extra jumps allowed in mid-air (tap jump again while airborne). */
export const AIR_JUMPS = 1;
export const DOUBLE_JUMP_VELOCITY = 580;
export const MAX_FALL_SPEED = 900;
/** Cloak glide: press and hold jump in mid-air to sink at this speed. */
export const GLIDE_FALL_SPEED = 120;
/** How quickly the cloak brakes a faster fall (per second). */
export const GLIDE_BRAKING = 14;

/** Grace period to still jump after walking off a ledge (seconds). */
export const COYOTE_TIME = 0.1;
/** How early a jump press is remembered before landing (seconds). */
export const JUMP_BUFFER_TIME = 0.12;

/** Swimming, in underwater stages. */
export const WATER = {
  moveSpeed: 190,
  acceleration: 7,
  gravity: 480,
  sinkSpeed: 130,
  strokeVelocity: 230, // each stroke rises about 55
  strokeRepeat: 0.4, // seconds between strokes while jump is held
  currentSpeed: 220,
  surfaceY: 10,
  stompBounce: 0.55, // stomps bounce less than in air
};

/** Rainy stages: wet ground and gusts of wind. */
export const STORM = {
  groundAcceleration: 5, // slippery, compared with ACCELERATION
  gustEvery: 7, // seconds
  gustLength: 2.6,
  gustSpeed: 80, // how much a gust speeds up or slows a jump, at most
};

/** Upward bounce after stomping, as a fraction of JUMP_VELOCITY. */
export const STOMP_BOUNCE = 0.6;
export const BOSS_STOMP_BOUNCE = 0.75;

/** Longest simulated step, so a stall can't tunnel through walls. */
export const MAX_FRAME_DT = 1 / 30;

/** Launch speed off a bounce mushroom (about 250 up, over walls you can't jump). */
export const MUSHROOM_BOUNCE_VELOCITY = 950;
