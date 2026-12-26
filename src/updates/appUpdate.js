// "A new version is out", through Google Play's in-app updates. It only works
// for copies installed from Google Play, so Expo Go and test APKs find nothing.

import { isRunningInExpoGo } from 'expo';
import { Linking, Platform } from 'react-native';

const STORE_URL = 'https://play.google.com/store/apps/details?id=com.kinngshishupal.lanternrun';

function loadLibrary() {
  if (Platform.OS !== 'android' || isRunningInExpoGo()) return null;
  try {
    return require('expo-in-app-updates');
  } catch {
    return null; // a build made before the module was added
  }
}

const library = loadLibrary();
let immediateAllowed = true;

/**
 * Asks Google Play about a newer version.
 * @returns {Promise<'offer' | 'resume' | 'install' | 'none' | 'unknown'>}
 *   resume: the player left halfway through updating. install: it's already
 *   downloaded. unknown: couldn't ask, e.g. offline.
 */
export async function checkForUpdate() {
  if (!library) return 'none';
  try {
    const info = await library.checkForUpdate();
    if (info.readyToInstall) return 'install';
    if (info.updateInProgress) return 'resume';
    if (!info.updateAvailable) return 'none';
    immediateAllowed = info.immediateAllowed !== false;
    return 'offer';
  } catch {
    return 'unknown';
  }
}

/** Google Play's own update screen, or failing that, the game's store page. */
export async function startUpdate() {
  try {
    // Without `autoComplete: false`, a background download would restart the
    // app the moment it finished, even mid-stage. It's installed next launch.
    if (await library.startUpdate(immediateAllowed, { autoComplete: false })) return;
  } catch {
    // fall through to the store page
  }
  Linking.openURL(STORE_URL).catch(() => {});
}

/** Installs an update that has already been downloaded. Restarts the app. */
export async function installUpdate() {
  try {
    await library.completeUpdate();
  } catch {
    // tried again next launch
  }
}
