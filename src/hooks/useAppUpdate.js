import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { PREVIEW_UPDATE_POPUP } from '../constants';
import { checkForUpdate, installUpdate, startUpdate } from '../updates/appUpdate';

/** Wait this long before asking Google Play again after hearing "no update". */
const RECHECK_MS = 60 * 60 * 1000;

/**
 * Looks for a new version when the player is on the level select screen, and
 * when they come back to the app there. Never during a stage, because updating
 * restarts the app. Offers it once per launch.
 * @param {boolean} atHome
 */
export function useAppUpdate(atHome) {
  const [offered, setOffered] = useState(PREVIEW_UPDATE_POPUP);
  const handled = useRef(PREVIEW_UPDATE_POPUP);
  const nextCheck = useRef(0);

  useEffect(() => {
    if (!atHome) return undefined;
    let left = false;
    let checking = false;

    const check = async () => {
      if (checking || handled.current || Date.now() < nextCheck.current) return;
      checking = true;
      const result = await checkForUpdate();
      checking = false;
      if (left) return; // a stage has started: ask again back here
      if (result === 'none') nextCheck.current = Date.now() + RECHECK_MS;
      if (result === 'none' || result === 'unknown') return;
      handled.current = true;
      if (result === 'offer') setOffered(true);
      if (result === 'resume') startUpdate();
      if (result === 'install') installUpdate();
    };

    check();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') check();
    });
    return () => {
      left = true;
      subscription.remove();
    };
  }, [atHome]);

  const later = useCallback(() => setOffered(false), []);
  const update = useCallback(() => {
    setOffered(false);
    if (!PREVIEW_UPDATE_POPUP) startUpdate();
  }, []);

  return { offered: offered && atHome, update, later };
}
