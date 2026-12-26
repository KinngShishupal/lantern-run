import { StyleSheet, Text, View } from 'react-native';

import { COLORS, CONTROLS_HEIGHT, TOUCH_ZONES } from '../../constants';

const PAD_SIZE = 84;
const JUMP_WIDTH = 110;
/** Throw and jump sit side by side, well apart, with jump in the right corner. */
const PAD_GAP = 40;
/** How far outside its drawn edge the throw pad still reacts. */
const THROW_SLOP = 8;
const EDGE_MARGIN = 0.03; // of the screen width

/**
 * Multi-touch pad strip. The whole strip is the touch surface: the left
 * zones steer, then comes throw, with jump at the far right, so fingers don't need to hit the
 * drawn pads exactly. `highlight` ('move' | 'jump') outlines pads for the
 * tutorial. The throw pad only shows while there are throws left (`sparks`);
 * jump doesn't move, so it's always under the same thumb.
 */
export function TouchControls({ screenWidth, onInputChange, sparks = 0, highlight = null }) {
  const moveStyle = highlight === 'move' && styles.highlighted;
  const jumpStyle = highlight === 'jump' && styles.highlighted;

  const jumpRight = screenWidth * EDGE_MARGIN;
  const throwRight = jumpRight + JUMP_WIDTH + PAD_GAP;
  // Taps between the two pads jump: a missed jump costs more than a missed throw
  const throwEnd = screenWidth - throwRight + THROW_SLOP;

  const handleTouches = (e) => {
    const controls = { left: false, right: false, throw: false, jump: false };
    for (const touch of e.nativeEvent.touches || []) {
      const fx = touch.pageX / screenWidth;
      if (fx < TOUCH_ZONES.leftEnd) controls.left = true;
      else if (fx < TOUCH_ZONES.rightEnd) controls.right = true;
      else if (touch.pageX > throwEnd) controls.jump = true;
      else if (fx > TOUCH_ZONES.actionStart) controls.throw = true;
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
        {sparks > 0 && (
          <View style={[styles.pad, { right: throwRight }]}>
            <Text style={styles.throwText}>Throw</Text>
            <Text style={styles.sparkCount}>✦ {sparks}</Text>
          </View>
        )}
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
  jumpText: { color: COLORS.ink },
  highlighted: { borderWidth: 4, borderColor: COLORS.paper },
});
