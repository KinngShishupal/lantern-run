import { View } from 'react-native';

import { isOnScreen } from '../../game/engine/camera';
import { Boss, Shockwave } from './entities/Boss';
import { FirePatch, LavaGlow, Particles } from './entities/Effects';
import { Bat, Beetle, Ember, Hopper, Moth, Shot, Spitter } from './entities/Enemies';
import { ThornWheel, Vent } from './entities/Obstacles';
import { Checkpoint, GoalFlag, Heart, Seed, ThrowPower } from './entities/Pickups';
import { Player, ThrownLantern } from './entities/Player';
import { Solid, Spikes } from './entities/Terrain';
import { Current, Fish, Jelly } from './entities/Water';

/** A wheel's whole swing, so its chain doesn't pop out at the screen edge. */
const wheelBounds = (w) => ({ x: w.cx - w.radius - w.w, w: (w.radius + w.w) * 2 });

function Flyer({ S, flyer }) {
  switch (flyer.kind) {
    case 'moth': return <Moth S={S} moth={flyer} />;
    case 'fish': return <Fish S={S} fish={flyer} />;
    case 'jelly': return <Jelly S={S} jelly={flyer} />;
    default: return <Ember S={S} ember={flyer} />;
  }
}

/** Everything that scrolls with the camera, culled to what's on screen. */
export function WorldLayer({ S, level, player, camX, viewWidth }) {
  const visible = (obj) => isOnScreen(obj, camX, viewWidth);
  const alive = (e) => !e.dead && visible(e);
  const { boss, goal } = level;

  return (
    <View style={{ position: 'absolute', left: 0, top: 0, transform: [{ translateX: -S(camX) }] }}>
      {level.currents.map((c, i) => visible(c) && <Current key={`current${i}`} S={S} current={c} />)}
      {level.vents.map((v, i) => visible(v) && <Vent key={`vent${i}`} S={S} vent={v} />)}
      {level.solids.map((s, i) => visible(s) && (
        <Solid key={`solid${i}`} S={S} solid={s} mossColor={level.theme.moss} />
      ))}
      {level.lava && <LavaGlow S={S} width={level.width} t={boss?.t ?? 0} />}
      {level.spikes.map((s, i) => visible(s) && <Spikes key={`spikes${i}`} S={S} spikes={s} />)}
      {level.checkpoints.map((c, i) => visible(c) && <Checkpoint key={`cp${i}`} S={S} checkpoint={c} />)}
      {goal && visible(goal) && <GoalFlag S={S} goal={goal} />}
      {level.seeds.map((s, i) => !s.taken && visible(s) && <Seed key={`seed${i}`} S={S} seed={s} />)}
      {level.hearts.map((h, i) => !h.taken && visible(h) && <Heart key={`heart${i}`} S={S} heart={h} />)}
      {level.throwPowers.map((p, i) => !p.taken && visible(p) && <ThrowPower key={`power${i}`} S={S} power={p} />)}
      {level.spitters.map((e, i) => alive(e) && <Spitter key={`spitter${i}`} S={S} spitter={e} />)}
      {level.beetles.map((e, i) => alive(e) && <Beetle key={`beetle${i}`} S={S} beetle={e} />)}
      {level.hoppers.map((e, i) => alive(e) && <Hopper key={`hopper${i}`} S={S} hopper={e} />)}
      {level.bats.map((e, i) => alive(e) && <Bat key={`bat${i}`} S={S} bat={e} />)}
      {level.flyers.map((f, i) => alive(f) && <Flyer key={`flyer${i}`} S={S} flyer={f} />)}
      {level.wheels.map((w, i) => visible(wheelBounds(w)) && <ThornWheel key={`wheel${i}`} S={S} wheel={w} />)}
      {boss && !boss.dead && <Boss S={S} boss={boss} />}
      {level.firePatches.map((f, i) => <FirePatch key={`fire${i}`} S={S} patch={f} />)}
      {level.shockwaves.map((w, i) => <Shockwave key={`wave${i}`} S={S} wave={w} />)}
      {level.shots.map((s, i) => <Shot key={`shot${i}`} S={S} shot={s} />)}
      {level.sparks.map((s, i) => <ThrownLantern key={`spark${i}`} S={S} spark={s} />)}
      <Player S={S} player={player} />
      <Particles S={S} particles={level.particles} />
    </View>
  );
}
