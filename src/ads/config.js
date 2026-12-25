// AdMob ad unit ids, from the AdMob console (they contain a "/").
// Anything left null shows Google's test ads, and so does every debug build:
// tapping your own real ads can get an AdMob account suspended.
//
// The AdMob *app* ids (they contain a "~") live in app.json, under the
// react-native-google-mobile-ads plugin. Changing those needs a new build.

export const AD_UNITS = {
  android: { rewarded: null, banner: null },
  ios: { rewarded: null, banner: null },
};
