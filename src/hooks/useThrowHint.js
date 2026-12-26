import { useEffect, useState } from 'react';

import { GAME_EVENTS } from '../game/engine/events';
import { hasSeenThrowHint, markThrowHintSeen } from '../storage/preferences';

const HINT_MS = 4000;

/**
 * True for a few seconds when the player picks up a lantern for the first
 * time ever, to explain throwing.
 */
export function useThrowHint(store) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let seen = true; // until storage says otherwise
    let timer = null;
    let cancelled = false;
    hasSeenThrowHint().then((value) => {
      if (!cancelled) seen = value;
    });
    const unsubscribe = store.addEventListener((event) => {
      if (event !== GAME_EVENTS.throwPower || seen) return;
      seen = true;
      markThrowHintSeen();
      setVisible(true);
      timer = setTimeout(() => setVisible(false), HINT_MS);
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
      unsubscribe();
    };
  }, [store]);

  return visible;
}
