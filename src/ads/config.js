// AdMob ad unit ids, from the AdMob console (they contain a "/").
// Anything left null shows Google's test ads. So do debug builds and EAS
// "preview" builds (EXPO_PUBLIC_TEST_ADS in eas.json): tapping your own real
// ads can get an AdMob account suspended.
//
// The AdMob *app* ids (they contain a "~") live in app.json, under the
// react-native-google-mobile-ads plugin. Changing those needs a new build.

export const USE_TEST_ADS = __DEV__ || process.env.EXPO_PUBLIC_TEST_ADS === '1';

export const AD_UNITS = {
  android: {
    rewarded: 'ca-app-pub-8284285672679424/3906721187',
    banner: 'ca-app-pub-8284285672679424/3579418121',
  },
  ios: { rewarded: null, banner: null },
};
