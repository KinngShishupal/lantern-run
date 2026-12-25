import { StyleSheet, Text, View } from 'react-native';

import { COLORS, CONTROLS_HEIGHT, TOUCH_ZONES } from '../../constants';

const PAD_SIZE = 84;
const JUMP_WIDTH = 110;
/** Jump and throw sit side by side in the right corner. */
const PAD_GAP = 16;
const EDGE_MARGIN = 0.03; // of the screen width

/**
 * Multi-touch pad strip. The whole strip is the touch surface: the left
 * zones steer, then comes jump, with throw at the far right, so fingers don't need to hit the
 * drawn pads exactly. `highlight` ('move' | 'throw' | 'jump') outlines
 * pads for the tutorial; `sparks` is how many throws are left.
 */
export function TouchControls({ screenWidth, onInputChange, sparks = 0, highlight = null }) {
  const moveStyle = highlight === 'move' && styles.highlighted;
  const throwStyle = highlight === 'throw' && styles.highlighted;
  const jumpStyle = highlight === 'jump' && styles.highlighted;

  const throwRight = screenWidth * EDGE_MARGIN;
  const jumpRight = throwRight + PAD_SIZE + PAD_GAP;
  // Touches switch from jump to throw halfway between the two pads
  const throwStart = screenWidth - jumpRight + PAD_GAP / 2;

  const handleTouches = (e) => {
    const controls = { left: false, right: false, throw: false, jump: false };
    for (const touch of e.nativeEvent.touches || []) {
      const fx = touch.pageX / screenWidth;
      if (fx < TOUCH_ZONES.leftEnd) controls.left = true;
      else if (fx < TOUCH_ZONES.rightEnd) controls.right = true;
      else if (touch.pageX > throwStart) controls.throw = true;
      else if (fx > TOUCH_ZONES.jumpStart) controls.jump = true;
    }
    onInputChange(controls);
  };

  return (
    <View
      style={styles.controls}
      onTouchStart={handleTouches}
      onTouchMove={handleTouches}
      onTouchEnd={handleTouches}
      onTouchCancel={handleTouches}
    >
      <View pointerEvents="none" style={styles.padRow}>
        <View style={[styles.pad, moveStyle, { left: screenWidth * 0.04 }]}>
          <Text style={styles.padText}>◀</Text>
        </View>
        <View style={[styles.pad, moveStyle, { left: screenWidth * 0.25 }]}>
          <Text style={styles.padText}>▶</Text>
        </View>
        <View style={[styles.pad, throwStyle, sparks <= 0 && styles.empty, { right: throwRight }]}>
          <Text style={styles.throwText}>Throw</Text>
          <Text style={styles.sparkCount}>✦ {sparks}</Text>
        </View>
        <View style={[styles.pad, styles.jumpPad, jumpStyle, { right: jumpRight }]}>
          <Text style={[styles.padText, styles.jumpText]}>Jump</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  controls: { width: '100%', height: CONTROLS_HEIGHT, backgroundColor: COLORS.ink },
  padRow: { flex: 1 },
  pad: {
    position: 'absolute',
    top: 26,
    width: PAD_SIZE,
    height: PAD_SIZE,
    borderRadius: PAD_SIZE / 2,
    backgroundColor: COLORS.skyLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  jumpPad: { width: JUMP_WIDTH, backgroundColor: COLORS.glow },
  padText: { color: COLORS.paper, fontSize: 24, fontWeight: '900' },
  throwText: { color: COLORS.paper, fontSize: 17, fontWeight: '900' },
  sparkCount: { color: COLORS.glow, fontSize: 16, fontWeight: '800' },
  empty: { opacity: 0.45 },
  jumpText: { color: COLORS.ink },
  highlighted: { borderWidth: 4, borderColor: COLORS.paper },
});
