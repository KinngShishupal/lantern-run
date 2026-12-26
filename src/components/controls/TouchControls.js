import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { COLORS, CONTROLS_HEIGHT, TOUCH_ZONES } from '../../constants';
import { JUMP_PAD, JumpPad } from './JumpPad';
import { MovePad } from './MovePad';
import { ThrowPad } from './ThrowPad';

/** Throw and jump sit side by side, well apart, with jump in the right corner. */
const PAD_GAP = 40;
/** How far outside its drawn edge the throw pad still reacts. */
const THROW_SLOP = 8;
const EDGE_MARGIN = 0.03; // of the screen width
const LEFT_PAD_X = 0.03;
const RIGHT_PAD_X = 0.24;

const NOTHING_HELD = { left: false, right: false, throw: false, jump: false };
const sameControls = (a, b) => Object.keys(a).every((k) => a[k] === b[k]);

/**
 * Multi-touch pad strip. The whole strip is the touch surface: the left
 * zones steer, then comes throw, with jump at the far right, so fingers don't need to hit the
 * drawn pads exactly. `highlight` ('move' | 'jump') outlines pads for the
 * tutorial. The throw pad only shows while there are throws left (`sparks`);
 * jump doesn't move, so it's always under the same thumb.
 */
export function TouchControls({ screenWidth, onInputChange, sparks = 0, highlight = null }) {
  const [held, setHeld] = useState(NOTHING_HELD); // for the pads' press animations

  const jumpRight = screenWidth * EDGE_MARGIN;
  const throwRight = jumpRight + JUMP_PAD.w + PAD_GAP;
  // Taps between the two pads jump: a missed jump costs more than a missed throw
  const throwEnd = screenWidth - throwRight + THROW_SLOP;

  const handleTouches = (e) => {
    const controls = { ...NOTHING_HELD };
    for (const touch of e.nativeEvent.touches || []) {
      const fx = touch.pageX / screenWidth;
      if (fx < TOUCH_ZONES.leftEnd) controls.left = true;
      else if (fx < TOUCH_ZONES.rightEnd) controls.right = true;
      else if (touch.pageX > throwEnd) controls.jump = true;
      else if (fx > TOUCH_ZONES.actionStart) controls.throw = true;
    }
    setHeld((current) => (sameControls(current, controls) ? current : controls));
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
        <MovePad
          left={screenWidth * LEFT_PAD_X}
          direction={-1}
          pressed={held.left}
          highlighted={highlight === 'move'}
        />
        <MovePad
          left={screenWidth * RIGHT_PAD_X}
          direction={1}
          pressed={held.right}
          highlighted={highlight === 'move'}
        />
        {sparks > 0 && <ThrowPad right={throwRight} pressed={held.throw} sparks={sparks} />}
        <JumpPad right={jumpRight} pressed={held.jump} highlighted={highlight === 'jump'} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  controls: { width: '100%', height: CONTROLS_HEIGHT, backgroundColor: COLORS.ink },
  padRow: { flex: 1 },
});
