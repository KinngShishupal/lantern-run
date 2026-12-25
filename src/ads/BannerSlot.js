import { useRef } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '../constants';
import { adUnitId, adsAreDemo, adsLibrary, useAds } from './ads';

function AdMobBanner() {
  const { BannerAd, BannerAdSize, useForeground } = adsLibrary;
  const banner = useRef(null);
  // iOS can drop a banner while the app is in the background
  useForeground(() => {
    if (Platform.OS === 'ios') banner.current?.load();
  });
  return <BannerAd ref={banner} unitId={adUnitId('banner')} size={BannerAdSize.BANNER} />;
}

/** A 320 x 50 banner. Keeps its space while loading, so buttons never jump under a finger. */
export function BannerSlot() {
  const { started } = useAds();
  if (!adsAreDemo && !adsLibrary) return null;
  return (
    <View style={styles.slot}>
      {adsAreDemo && <Text style={styles.demo}>Banner ad (real ads need a build, not Expo Go)</Text>}
      {!adsAreDemo && started && <AdMobBanner />}
    </View>
  );
}

const styles = StyleSheet.create({
  slot: { width: 320, height: 50, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.skyLow },
  demo: { color: COLORS.paper, fontSize: 12, fontWeight: '700' },
});
