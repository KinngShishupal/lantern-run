import { memo } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, Ellipse, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';

import { COLORS } from '../../constants';
import { usePressSpring } from '../../hooks/usePressSpring';

export const JUMP_PAD = { w: 110, h: 104 };

const CAP = 'M 3 60 C 3 26 26 8 55 8 C 84 8 107 26 107 60 C 107 70 82 75 55 75 C 28 75 3 70 3 60 Z';
/** cx, cy, rx, ry: kept to the edges, clear of the label. */
const SPOTS = [[24, 35, 7, 6], [49, 16, 6, 3.6], [82, 26, 6.5, 5], [97, 48, 4.5, 5.5], [13, 54, 4, 4.5]];

/** The artwork never changes, so it isn't redrawn on every game tick. */
const MushroomArt = memo(function MushroomArt({ highlighted }) {
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${JUMP_PAD.w} ${JUMP_PAD.h}`}>
      <Defs>
        <LinearGradient id="jumpCap" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={COLORS.mushroomCapLight} />
          <Stop offset="1" stopColor={COLORS.mushroomCap} />
        </LinearGradient>
      </Defs>
      <Path d="M 40 68 C 41 82 36 90 33 97 Q 55 105 77 97 C 74 90 69 82 70 68 Z" fill={COLORS.mushroomStem} />
      {/* moss around the foot */}
      <Path d="M 18 102 Q 24 90 33 95 Q 40 88 48 96 Q 56 90 63 96 Q 71 88 78 95 Q 87 90 92 102 Z" fill={COLORS.mushroomMoss} />
      <Path
        d={CAP}
        fill="url(#jumpCap)"
        stroke={highlighted ? COLORS.paper : COLORS.mushroomCapDark}
        strokeWidth={highlighted ? 5 : 2.5}
      />
      {SPOTS.map(([cx, cy, rx, ry]) => (
        <Ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} fill={COLORS.paper} opacity={0.92} />
      ))}
      {/* two arrows springing up */}
      <Path
        d="M 45 34 L 55 25 L 65 34 M 45 43 L 55 34 L 65 43"
        stroke={COLORS.glow}
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
});

const Glow = memo(function Glow() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 100 100">
      <Defs>
        <RadialGradient id="jumpGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={COLORS.mushroomCapLight} stopOpacity={0.75} />
          <Stop offset="1" stopColor={COLORS.mushroomCapLight} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Ellipse cx={50} cy={50} rx={50} ry={50} fill="url(#jumpGlow)" />
    </Svg>
  );
});

/**
 * The jump button: a bounce mushroom that squashes under the thumb, lights up
 * and springs back when released. Only draws; TouchControls handles touches.
 */
export const JumpPad = memo(function JumpPad({ right, pressed, highlighted }) {
  const squash = usePressSpring(pressed);
  const scaleX = squash.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] });
  const scaleY = squash.interpolate({ inputRange: [0, 1], outputRange: [1, 0.76] });
  return (
    <View style={[styles.pad, { right }]}>
      <Animated.View style={[styles.glow, { opacity: squash }]}>
        <Glow />
      </Animated.View>
      <Animated.View style={[styles.mushroom, { transform: [{ scaleX }, { scaleY }] }]}>
        <MushroomArt highlighted={highlighted} />
        <Text style={styles.label}>JUMP</Text>
      </Animated.View>
    </View>
  );
});

const styles = StyleSheet.create({
  pad: { position: 'absolute', top: 18, width: JUMP_PAD.w, height: JUMP_PAD.h },
  glow: { position: 'absolute', left: -20, right: -20, top: -18, bottom: -10 },
  mushroom: { width: JUMP_PAD.w, height: JUMP_PAD.h, transformOrigin: 'bottom' },
  label: {
    position: 'absolute',
    top: 45,
    left: 0,
    right: 0,
    textAlign: 'center',
    color: COLORS.paper,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900',
    letterSpacing: 1,
    textShadowColor: COLORS.ink,
    textShadowRadius: 4,
  },
});
