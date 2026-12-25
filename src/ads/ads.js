// AdMob: consent, start-up and the rewarded video. The game must stay playable
// without ads (offline, no fill, no consent), so nothing here ever throws.
//
// Expo Go doesn't include the native ads module, so there the game runs in
// demo mode: stand-ins that make it possible to try the whole flow.

import { isRunningInExpoGo } from 'expo';
import { useSyncExternalStore } from 'react';
import { Alert, Platform } from 'react-native';

import { AD_UNITS, USE_TEST_ADS } from './config';

const RETRY_MS = 30000;

export const adsAreDemo = isRunningInExpoGo();

function loadLibrary() {
  if (adsAreDemo || Platform.OS === 'web') return null;
  try {
    return require('react-native-google-mobile-ads');
  } catch {
    return null; // a build made before the ads module was added
  }
}

/** The ads library, or null where it can't run. */
export const adsLibrary = loadLibrary();

/** @param {'rewarded' | 'banner'} format */
export function adUnitId(format) {
  const { TestIds } = adsLibrary;
  const testId = format === 'rewarded' ? TestIds.REWARDED : TestIds.BANNER;
  return USE_TEST_ADS ? testId : AD_UNITS[Platform.OS]?.[format] ?? testId;
}

// `started`: ads may be requested. `video`: 'loading' | 'ready' | 'unavailable'
let state = {
  started: adsAreDemo,
  video: adsAreDemo ? 'ready' : adsLibrary ? 'loading' : 'unavailable',
};
const listeners = new Set();

function setState(patch) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const useAds = () => useSyncExternalStore(subscribe, () => state);

let rewarded = null;

function loadVideo() {
  setState({ video: 'loading' });
  rewarded.load();
}

function prepareVideo() {
  const { AdEventType, RewardedAd, RewardedAdEventType } = adsLibrary;
  rewarded = RewardedAd.createForAdRequest(adUnitId('rewarded'));
  rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => setState({ video: 'ready' }));
  rewarded.addAdEventListener(AdEventType.ERROR, () => {
    if (state.video !== 'loading') return; // a failed show is handled by showRewardedVideo
    setState({ video: 'unavailable' });
    setTimeout(loadVideo, RETRY_MS);
  });
  loadVideo();
}

let starting = false;

async function startSdk() {
  if (starting || state.started) return;
  starting = true;
  try {
    const { AdsConsent, MaxAdContentRating, default: mobileAds } = adsLibrary;
    const { canRequestAds } = await AdsConsent.getConsentInfo();
    if (!canRequestAds) return;
    await mobileAds().setRequestConfiguration({ maxAdContentRating: MaxAdContentRating.PG });
    await mobileAds().initialize();
    setState({ started: true });
    prepareVideo();
  } catch {
    setState({ video: 'unavailable' });
  } finally {
    starting = false;
  }
}

/** Asks for ad consent where the law requires it, then starts the ads. */
export async function initAds() {
  if (!adsLibrary || state.started) return;
  try {
    await adsLibrary.AdsConsent.gatherConsent();
  } catch {
    // Offline, or no consent message set up: the last known answer still counts
  }
  await startSdk();
  if (!state.started) setState({ video: 'unavailable' });
}

const showDemoVideo = () =>
  new Promise((resolve) => {
    Alert.alert(
      'Test video',
      'Expo Go can’t show real ads. In a real build, a video plays here.',
      [
        { text: 'Close early', style: 'cancel', onPress: () => resolve(false) },
        { text: 'Watched it all', onPress: () => resolve(true) },
      ],
      { cancelable: false },
    );
  });

/**
 * Plays the video. Resolves once it closes: true if the player watched enough
 * to earn the reward, false if not (or if it couldn't be shown).
 */
export function showRewardedVideo() {
  if (adsAreDemo) return showDemoVideo();
  if (!rewarded || state.video !== 'ready') return Promise.resolve(false);

  const { AdEventType, RewardedAdEventType } = adsLibrary;
  return new Promise((resolve) => {
    let earned = false;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      unsubscribe.forEach((off) => off());
      loadVideo(); // have the next one ready
      resolve(earned);
    };
    const unsubscribe = [
      rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => { earned = true; }),
      rewarded.addAdEventListener(AdEventType.CLOSED, finish),
    ];
    rewarded.show().catch(finish);
  });
}
