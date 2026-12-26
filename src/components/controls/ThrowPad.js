import { memo, useEffect, useState } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import Svg, { Defs, Ellipse, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

import { COLORS } from '../../constants';
import { usePressSpring } from '../../hooks/usePressSpring';

const THROW_PAD = { w: 84, h: 112 };

const LanternArt = memo(function LanternArt() {
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${THROW_PAD.w} ${THROW_PAD.h}`}>
      <Defs>
        <RadialGradient id="throwGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={COLORS.glow} stopOpacity={0.6} />
          <Stop offset="1" stopColor={COLORS.glow} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Ellipse cx={42} cy={58} rx={42} ry={48} fill="url(#throwGlow)" />
      {/* handle */}
      <Path d="M 22 28 C 22 -4 62 -4 62 28" stroke={COLORS.lanternMetal} strokeWidth={5} fill="none" />
      {/* cap */}
      <Path d="M 16 34 Q 20 22 34 20 L 50 20 Q 64 22 68 34 Z" fill={COLORS.lanternMetal} />
      {/* glass */}
      <Rect x={17} y={34} width={50} height={48} rx={9} fill={COLORS.glow} stroke={COLORS.lanternMetal} strokeWidth={4} />
      {/* flame, behind the number of throws left */}
      <Path
        d="M 42 36 C 46 46 60 52 58 64 C 56 76 28 76 26 64 C 25 54 38 50 42 36 Z"
        fill={COLORS.lanternFlame}
      />
      {/* base, with the label */}
      <Rect x={8} y={81} width={68} height={24} rx={8} fill={COLORS.lanternMetal} />
    </Svg>
  );
});

/**
 * The throw button: a lantern that pops up when there are throws to use, and
 * swings when tapped. `sparks` is how many are left.
 */
export const ThrowPad = memo(function ThrowPad({ right, pressed, sparks }) {
  const press = usePressSpring(pressed);
  const [appear] = useState(() => new Animated.Value(0));
  useEffect(() => {
    Animated.spring(appear, { toValue: 1, speed: 14, bounciness: 14, useNativeDriver: true }).start();
  }, [appear]);
  const rotate = press.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-22deg'] });
  return (
    <Animated.View style={[styles.pad, { right, transform: [{ scale: appear }, { rotate }] }]}>
      <LanternArt />
      <Text style={styles.count}>{sparks}</Text>
      <Text style={styles.label}>THROW</Text>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  // Swings from the handle
  pad: { position: 'absolute', top: 12, width: THROW_PAD.w, height: THROW_PAD.h, transformOrigin: 'top' },
  count: {
    position: 'absolute',
    top: 45,
    left: 0,
    right: 0,
    textAlign: 'center',
    color: COLORS.ink,
    fontSize: 23,
    lineHeight: 28,
    fontWeight: '900',
  },
  label: {
    position: 'absolute',
    top: 84,
    left: 0,
    right: 0,
    textAlign: 'center',
    color: COLORS.paper,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
});
