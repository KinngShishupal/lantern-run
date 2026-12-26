import { memo } from 'react';
import { Animated, StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { COLORS } from '../../constants';
import { usePressSpring } from '../../hooks/usePressSpring';

export const MOVE_PAD = { w: 100, h: 88 };

const LEAF = 'M 12 46 C 22 8 64 4 97 44 C 64 84 24 82 12 46 Z';
const VEINS = 'M 30 45 L 26 27 M 46 44 L 42 17 M 30 46 L 28 64 M 46 45 L 44 72';

/** A leaf pointing right. The artwork never changes, so ticks don't redraw it. */
const LeafArt = memo(function LeafArt({ highlighted }) {
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${MOVE_PAD.w} ${MOVE_PAD.h}`}>
      <Defs>
        <LinearGradient id="moveLeaf" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={COLORS.leafLight} />
          <Stop offset="1" stopColor={COLORS.leaf} />
        </LinearGradient>
      </Defs>
      <Path d="M 3 56 Q 6 49 14 46" stroke={COLORS.leafDark} strokeWidth={5} strokeLinecap="round" fill="none" />
      <Path
        d={LEAF}
        fill="url(#moveLeaf)"
        stroke={highlighted ? COLORS.paper : COLORS.leafDark}
        strokeWidth={highlighted ? 5 : 2.5}
        strokeLinejoin="round"
      />
      <Path d="M 14 46 Q 50 42 90 44" stroke={COLORS.leafDark} strokeWidth={2} opacity={0.6} fill="none" />
      <Path d={VEINS} stroke={COLORS.leafDark} strokeWidth={2} strokeLinecap="round" opacity={0.6} fill="none" />
      <Path
        d="M 49 28 L 75 44 L 49 60 Z"
        fill={COLORS.paper}
        stroke={COLORS.paper}
        strokeWidth={5}
        strokeLinejoin="round"
      />
    </Svg>
  );
});

/** A steering button: a leaf that leans the way it points while held. */
export const MovePad = memo(function MovePad({ left, direction, pressed, highlighted }) {
  const press = usePressSpring(pressed);
  const to = (value) => press.interpolate({ inputRange: [0, 1], outputRange: [0, value] });
  return (
    <Animated.View
      style={[
        styles.pad,
        {
          left,
          transform: [
            { scaleX: direction }, // mirrored to point left
            { translateX: to(7) },
            { scale: press.interpolate({ inputRange: [0, 1], outputRange: [1, 0.9] }) },
          ],
        },
      ]}
    >
      <LeafArt highlighted={highlighted} />
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: to(0.35) }]}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${MOVE_PAD.w} ${MOVE_PAD.h}`}>
          <Path d={LEAF} fill={COLORS.glow} />
        </Svg>
      </Animated.View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  pad: { position: 'absolute', top: 24, width: MOVE_PAD.w, height: MOVE_PAD.h },
});
