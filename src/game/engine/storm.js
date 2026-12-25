// Weather for rainy stages. Gusts of wind build and fade on a timer, taking
// turns blowing left and right. They only push the player in mid-air.

import { STORM } from '../../constants';

/** @param {number} rain how heavy the rain is, 0..1 */
export const createStorm = (rain) => ({ rain, t: 0, gust: 0 });

export function updateStorm(storm, dt) {
  storm.t += dt;
  const cycle = Math.floor(storm.t / STORM.gustEvery);
  const intoGust = (storm.t % STORM.gustEvery) - (STORM.gustEvery - STORM.gustLength);
  const strength = intoGust > 0 ? Math.sin((intoGust / STORM.gustLength) * Math.PI) : 0;
  const direction = cycle % 2 ? 1 : -1;
  storm.gust = direction * strength * STORM.gustSpeed * (0.5 + storm.rain / 2);
}
