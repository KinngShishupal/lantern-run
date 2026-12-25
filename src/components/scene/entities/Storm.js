// Everything that only appears in rainy stages.

import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { COLORS, GROUND_Y, STORM, WORLD_HEIGHT } from '../../../constants';
import { Triangle } from '../primitives';

const abs = (S, x, y, w, h) => ({ position: 'absolute', left: S(x), top: S(y), width: S(w), height: S(h) });

const MAX_DROPS = 150;
const DROP = { length: 18, speed: 620, slant: 0.12 };
/** How far drops lean per unit of gust speed. */
const GUST_SLANT = 0.006;

/** Falling rain, drawn as one path so heavy rain costs no more than light. */
export function Rain({ S, storm, viewWidth, camX }) {
  const { rain, t, gust } = storm;
  const count = Math.round(MAX_DROPS * (0.25 + 0.75 * rain));
  const slant = DROP.slant + gust * GUST_SLANT;
  const span = viewWidth + 80;
  let d = '';
  for (let i = 0; i < count; i++) {
    const speed = DROP.speed * (0.8 + (i % 5) * 0.1);
    const y = ((t * speed + i * 71) % (WORLD_HEIGHT + 40)) - 20;
    const x = ((((i * 137.5 - camX * 0.8 + y * slant) % span) + span) % span) - 40;
    d += `M${x.toFixed(1)} ${y.toFixed(1)}l${(DROP.length * slant).toFixed(1)} ${DROP.length}`;
  }
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width={S(viewWidth)} height={S(WORLD_HEIGHT)} viewBox={`0 0 ${viewWidth} ${WORLD_HEIGHT}`}>
        <Path d={d} stroke={COLORS.rain} strokeWidth={1.6} strokeLinecap="round" fill="none" />
      </Svg>
    </View>
  );
}

const CLOUDS = Array.from({ length: 9 }, (_, i) => ({ at: i / 8, w: 190 + (i % 3) * 50, h: 60 + (i % 2) * 22 }));

/** A bank of storm clouds along the top of the sky. */
export function StormClouds({ S, screenWidth }) {
  return CLOUDS.map((c, i) => (
    <View
      key={i}
      style={{
        position: 'absolute',
        left: c.at * screenWidth - S(c.w / 2),
        top: S(-c.h * 0.55),
        width: S(c.w),
        height: S(c.h),
        borderRadius: S(c.h / 2),
        backgroundColor: COLORS.cloud,
      }}
    />
  ));
}

const ZIGZAG = 8;

/** Lightning: a glowing mark on the ground warns first, then the bolt lands. */
export function Lightning({ S, vent }) {
  const { x, w, phase, t } = vent;
  const cx = x + w / 2;
  const flicker = 0.5 + 0.5 * Math.sin(t * 30);
  if (phase === 'idle') {
    return <View style={{ ...abs(S, x, GROUND_Y - 3, w, 4), borderRadius: S(2), backgroundColor: COLORS.cloud }} />;
  }
  if (phase === 'warn') {
    return (
      <>
        <View style={{ ...abs(S, x, 0, w, GROUND_Y), backgroundColor: COLORS.boltGlow, opacity: 0.25 + flicker * 0.35 }} />
        <View style={{ ...abs(S, x - 5, GROUND_Y - 6, w + 10, 8), borderRadius: S(4), backgroundColor: COLORS.bolt, opacity: 0.5 + flicker * 0.5 }} />
      </>
    );
  }
  const step = GROUND_Y / ZIGZAG;
  let d = `M${w} 0`;
  for (let i = 1; i <= ZIGZAG; i++) d += `L${i === ZIGZAG ? w : w + (i % 2 ? 11 : -11)} ${i * step}`;
  return (
    <>
      <View style={{ ...abs(S, cx - w * 0.75, 0, w * 1.5, GROUND_Y), borderRadius: S(w), backgroundColor: COLORS.boltGlow }} />
      <View style={abs(S, cx - w, 0, w * 2, GROUND_Y)}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${w * 2} ${GROUND_Y}`}>
          <Path d={d} stroke={COLORS.bolt} strokeWidth={8} strokeLinejoin="round" fill="none" />
          <Path d={d} stroke={COLORS.paper} strokeWidth={3} strokeLinejoin="round" fill="none" />
        </Svg>
      </View>
    </>
  );
}

function CrowWing({ S, boss, side }) {
  const flap = Math.sin(boss.t * 9) * 22;
  const left = side === 'left';
  return (
    <View
      style={{
        ...abs(S, left ? -34 : boss.w - 28, 2, 62, 30),
        borderTopLeftRadius: S(left ? 28 : 6),
        borderTopRightRadius: S(left ? 6 : 28),
        borderBottomLeftRadius: S(left ? 4 : 20),
        borderBottomRightRadius: S(left ? 20 : 4),
        backgroundColor: boss.dark,
        transform: [{ rotate: `${left ? flap : -flap}deg` }],
      }}
    />
  );
}

/** The Storm Crow: broad wings, a sharp beak and a spark on its chest. */
export function CrowBody({ S, boss }) {
  const { w, h, t } = boss;
  const right = boss.facing > 0;
  return (
    <>
      <CrowWing S={S} boss={boss} side="left" />
      <CrowWing S={S} boss={boss} side="right" />
      <View style={{ ...abs(S, w * 0.12, 0, w * 0.76, h), borderRadius: S(h / 2), backgroundColor: boss.color }} />
      <View style={{ ...abs(S, right ? w * 0.84 : w * 0.16 - 22, h * 0.36, 22, 16), transform: [{ rotate: right ? '90deg' : '-90deg' }] }}>
        <Triangle S={S} width={16} height={22} color={COLORS.glow} />
      </View>
      <View style={{ ...abs(S, w / 2 - 10, h * 0.58, 20, 20), opacity: 0.6 + 0.4 * Math.sin(t * 7) }}>
        <Svg width="100%" height="100%" viewBox="0 0 20 20">
          <Path d="M12 0 L4 11 L9 11 L7 20 L16 8 L11 8 Z" fill={COLORS.bolt} />
        </Svg>
      </View>
    </>
  );
}

/** Streaks racing across the screen while a gust blows. */
export function WindStreaks({ S, storm, viewWidth }) {
  const strength = Math.abs(storm.gust) / STORM.gustSpeed;
  if (strength < 0.1) return null;
  const travel = storm.t * 700 * Math.sign(storm.gust);
  const span = viewWidth + 160;
  return [70, 150, 215, 290].map((y, i) => (
    <View
      key={y}
      pointerEvents="none"
      style={{
        ...abs(S, ((((travel + i * 310) % span) + span) % span) - 120, y, 90 + i * 12, 2.5),
        borderRadius: S(2),
        backgroundColor: COLORS.paper,
        opacity: strength * 0.45,
      }}
    />
  ));
}
