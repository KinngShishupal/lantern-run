import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { COLORS } from '../../../constants';
import { GlowOrb } from '../primitives';
import { LanternIcon } from './Player';

export function Seed({ S, seed }) {
  return (
    <GlowOrb
      S={S}
      x={seed.x - 6}
      y={seed.y - 6}
      size={28}
      coreSize={12}
      glowColor={COLORS.glowSoft}
      coreColor={COLORS.glow}
    />
  );
}

/** An extra life. */
export function Heart({ S, heart }) {
  return (
    <View style={{ position: 'absolute', left: S(heart.x), top: S(heart.y) }}>
      <Svg width={S(heart.w)} height={S(heart.h)} viewBox="0 0 24 24">
        <Path
          d="M12 21 C5 15.5 2 12 2 8 a5 5 0 0 1 10 -2 a5 5 0 0 1 10 2 C22 12 19 15.5 12 21 Z"
          fill={COLORS.hp}
          stroke={COLORS.paper}
          strokeWidth={1.5}
        />
      </Svg>
    </View>
  );
}

/** The throw power: a lantern bobbing in a pulsing, ringed glow. */
export function ThrowPower({ S, power }) {
  const cx = power.x + power.w / 2;
  const cy = power.y + power.h / 2 + Math.sin(power.t * 3) * 3;
  const ring = 44 + Math.sin(power.t * 5) * 4;
  const box = (size) => ({
    position: 'absolute', left: S(cx - size / 2), top: S(cy - size / 2), width: S(size), height: S(size),
  });
  return (
    <>
      <View
        style={[box(ring), {
          borderRadius: S(ring / 2), borderWidth: S(2), borderColor: COLORS.glow, backgroundColor: COLORS.glowSoft,
        }]}
      />
      <View style={box(30)}>
        <LanternIcon />
      </View>
    </>
  );
}

/** A lantern post that lights up once reached. */
export function Checkpoint({ S, checkpoint }) {
  const { lit } = checkpoint;
  return (
    <View style={{ position: 'absolute', left: S(checkpoint.x), top: S(checkpoint.y) }}>
      {lit && (
        <View
          style={{
            position: 'absolute',
            left: S(-12),
            top: S(-14),
            width: S(40),
            height: S(40),
            borderRadius: S(20),
            backgroundColor: COLORS.glowSoft,
          }}
        />
      )}
      <View
        style={{
          width: S(16),
          height: S(16),
          borderRadius: S(4),
          backgroundColor: lit ? COLORS.glow : COLORS.skyLow,
          borderWidth: S(2),
          borderColor: COLORS.ink,
        }}
      />
      <View style={{ marginLeft: S(6), width: S(4), height: S(44), backgroundColor: COLORS.post }} />
    </View>
  );
}

export function GoalFlag({ S, goal }) {
  return (
    <>
      <View
        style={{
          position: 'absolute',
          left: S(goal.x + 10),
          top: S(goal.y),
          width: S(4),
          height: S(goal.h),
          backgroundColor: COLORS.paper,
        }}
      />
      <View
        style={{
          position: 'absolute',
          left: S(goal.x + 14),
          top: S(goal.y + 4),
          width: S(34),
          height: S(22),
          backgroundColor: COLORS.glow,
          borderTopRightRadius: S(10),
          borderBottomRightRadius: S(10),
        }}
      />
    </>
  );
}
