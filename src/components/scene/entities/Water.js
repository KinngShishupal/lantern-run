// Everything that only appears in underwater stages.

import { StyleSheet, View } from 'react-native';

import { COLORS } from '../../../constants';
import { GlowOrb, Triangle } from '../primitives';

const abs = (S, x, y, w, h) => ({ position: 'absolute', left: S(x), top: S(y), width: S(w), height: S(h) });

const RAYS = [{ x: 0.08, w: 60 }, { x: 0.3, w: 34 }, { x: 0.52, w: 80 }, { x: 0.8, w: 46 }];

/** Moonlight slanting down from the surface, behind everything. */
export function LightRays({ S, screenWidth }) {
  return RAYS.map((ray, i) => (
    <View
      key={i}
      style={{
        position: 'absolute',
        left: ray.x * screenWidth,
        top: S(-60),
        width: S(ray.w),
        height: S(460),
        backgroundColor: COLORS.waterLight,
        transform: [{ rotate: '18deg' }],
      }}
    />
  ));
}

/** A blue wash over the scene, brighter along the surface. */
export function WaterTint({ S }) {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: COLORS.waterTint }]}>
      <View style={{ height: S(5), backgroundColor: COLORS.bubble, opacity: 0.55 }} />
      <View style={{ height: S(10), backgroundColor: COLORS.bubble, opacity: 0.18 }} />
    </View>
  );
}

const CURRENT_BUBBLES = 9;

/** A column of moving water; the bubbles show which way it pushes. */
export function Current({ S, current }) {
  const { x, y, w, h, t, push } = current;
  const up = push < 0;
  return (
    <View style={{ ...abs(S, x, y, w, h), backgroundColor: COLORS.waterLight, overflow: 'hidden' }}>
      {Array.from({ length: CURRENT_BUBBLES }, (_, i) => {
        const travel = (t * 170 + (i * h) / CURRENT_BUBBLES) % h;
        const size = 5 + (i % 3) * 2;
        return (
          <View
            key={i}
            style={{
              // streaks when it pushes down, round bubbles when it lifts
              ...abs(S, ((i * 37) % (w - 14)) + 4, up ? h - travel : travel, up ? size : 3, up ? size : 20),
              borderRadius: S(size / 2),
              backgroundColor: COLORS.bubble,
              opacity: 0.5,
            }}
          />
        );
      })}
    </View>
  );
}

/** A coral pillar growing from the lake bed, or hanging down from above. */
export function Coral({ S, solid }) {
  const { x, y, w, h } = solid;
  const hanging = y <= 0;
  const knobs = Math.max(1, Math.floor(h / 34));
  return (
    <View
      style={{
        ...abs(S, x, y, w, h),
        backgroundColor: COLORS.coral,
        overflow: 'hidden',
        borderTopLeftRadius: S(hanging ? 0 : 16),
        borderTopRightRadius: S(hanging ? 0 : 16),
        borderBottomLeftRadius: S(hanging ? 16 : 0),
        borderBottomRightRadius: S(hanging ? 16 : 0),
      }}
    >
      {Array.from({ length: knobs }, (_, i) => (
        <View
          key={i}
          style={{
            ...abs(S, i % 2 ? w * 0.58 : w * 0.16, 14 + i * 34, 13, 13),
            borderRadius: S(7),
            backgroundColor: COLORS.coralDark,
          }}
        />
      ))}
    </View>
  );
}

export function Fish({ S, fish }) {
  const tail = Math.sin(fish.t * 12) * 18;
  return (
    <View style={{ ...abs(S, fish.x, fish.y, fish.w, fish.h), transform: [{ scaleX: fish.dir > 0 ? 1 : -1 }] }}>
      <View style={{ ...abs(S, -3, 3, 14, 16), transform: [{ rotate: `${90 + tail}deg` }] }}>
        <Triangle S={S} width={16} height={13} color={COLORS.fishDark} />
      </View>
      <View style={{ ...abs(S, 7, 1, 27, 20), borderRadius: S(12), backgroundColor: COLORS.fish }} />
      <View style={{ ...abs(S, 15, 1, 4, 20), backgroundColor: COLORS.paper, opacity: 0.8 }} />
      <View style={{ ...abs(S, 25, 6, 5, 5), borderRadius: S(3), backgroundColor: COLORS.ink }} />
    </View>
  );
}

/** Jellyfish: a glowing bell with trailing tentacles. Can't be stomped. */
export function Jelly({ S, jelly }) {
  const pulse = 0.5 + 0.5 * Math.sin(jelly.t * 5);
  return (
    <View style={abs(S, jelly.x, jelly.y, jelly.w, jelly.h)}>
      <View style={{ ...abs(S, -10, -8, 48, 48), borderRadius: S(24), backgroundColor: COLORS.jellyGlow }} />
      {[0, 1, 2, 3].map((i) => (
        <View
          key={i}
          style={{
            ...abs(S, 4 + i * 6 + Math.sin(jelly.t * 4 + i) * 2, 15, 3, 17 - (i % 2) * 4),
            borderRadius: S(2),
            backgroundColor: COLORS.jelly,
          }}
        />
      ))}
      <View
        style={{
          ...abs(S, -pulse, 0, 28 + pulse * 2, 18),
          borderTopLeftRadius: S(14),
          borderTopRightRadius: S(14),
          borderBottomLeftRadius: S(5),
          borderBottomRightRadius: S(5),
          backgroundColor: COLORS.jelly,
        }}
      />
      {[8, 17].map((x) => (
        <View key={x} style={{ ...abs(S, x, 8, 4, 4), borderRadius: S(2), backgroundColor: COLORS.ink }} />
      ))}
    </View>
  );
}

const TEETH = 4;

/** The Abyss Angler: a big-jawed fish with a false lantern on its brow. */
export function AnglerBody({ S, boss }) {
  const { w, h, t } = boss;
  const sway = Math.sin(t * 3) * 4;
  return (
    <View style={{ ...abs(S, 0, 0, w, h), transform: [{ scaleX: boss.facing > 0 ? 1 : -1 }] }}>
      <View style={{ ...abs(S, -20, h * 0.18, 34, 36), transform: [{ rotate: `${90 + Math.sin(t * 6) * 12}deg` }] }}>
        <Triangle S={S} width={36} height={32} color={boss.dark} />
      </View>
      <View style={{ ...abs(S, 0, 0, w, h), borderRadius: S(h / 2), backgroundColor: boss.color }} />
      <View style={{ ...abs(S, w * 0.3, h * 0.55, 22, 14), borderRadius: S(8), backgroundColor: boss.dark }} />
      {/* jaw */}
      <View
        style={{
          ...abs(S, w * 0.56, h * 0.6, w * 0.4, h * 0.26),
          borderRadius: S(6),
          backgroundColor: COLORS.ink,
          flexDirection: 'row',
          justifyContent: 'space-evenly',
          alignItems: 'flex-end',
        }}
      >
        {Array.from({ length: TEETH }, (_, i) => (
          <Triangle key={i} S={S} width={7} height={9} color={COLORS.paper} />
        ))}
      </View>
      {/* lure */}
      <View style={{ ...abs(S, w * 0.74, -20, 3, 26), backgroundColor: boss.dark, transform: [{ rotate: '35deg' }] }} />
      <GlowOrb
        S={S}
        x={w * 0.84 - 10}
        y={-36 + sway}
        size={34}
        coreSize={13}
        glowColor={COLORS.glowSoft}
        coreColor={COLORS.glow}
      />
    </View>
  );
}
