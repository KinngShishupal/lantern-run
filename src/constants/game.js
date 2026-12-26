// Game rules: lives, timers and scoring.

/**
 * TEMPORARY, for testing: every stage can be played from the level select.
 * Set to false to restore normal unlocking. Never applies to release builds.
 */
export const UNLOCK_ALL_STAGES = __DEV__ && true;

/**
 * For testing: shows the "Update available" popup at launch, since Expo Go
 * can't ask Google Play. Set to true to see it. Never applies to release builds.
 */
export const PREVIEW_UPDATE_POPUP = __DEV__ && false;

export const START_LIVES = 3;
export const RESPAWN_INVULNERABILITY = 1.5; // seconds
/** After watching a video for an extra life: a little longer, to get your bearings. */
export const REVIVE_INVULNERABILITY = 3;
export const STAGE_BANNER_TIME = 2.2; // seconds
export const BOSS_DEFEAT_DELAY = 1.6; // seconds before the stage clears

/**
 * The lantern the player throws, once they've found a throw power. Each throw
 * uses a spark, and the power is gone when they run out.
 */
export const SPARK = {
  perPower: 3, // throws from each power picked up; they add up
  speed: 460,
  life: 0.8, // seconds, so a range of about 370
  cooldown: 0.35, // the hand is empty until a new lantern appears
  spin: 16, // radians per second
  size: 14,
  throwHeight: 10, // below the top of the player
};

export const SCORE = {
  seed: 10,
  moth: 30,
  fish: 30,
  jelly: 40,
  beetle: 50,
  hopper: 40,
  bat: 40,
  spitter: 60,
  bossHit: 100,
  bossDefeat: 500,
  lifeBonus: 100, // per life left when a stage is cleared
};

export const GAME_STATUS = {
  playing: 'playing',
  cleared: 'cleared',
  won: 'won',
  over: 'over',
};
