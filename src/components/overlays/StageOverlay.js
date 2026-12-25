import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { BannerSlot } from '../../ads/BannerSlot';
import { showRewardedVideo, useAds } from '../../ads/ads';
import { COLORS, GAME_STATUS, SCORE, WORLDS } from '../../constants';
import { STAGES } from '../../game/levels/stages';
import { Button } from '../ui/Button';

const FADE_MS = 250;
/** Ignores taps at first: the player may still be mashing jump or throw. */
const TAP_DELAY_MS = 700;

function Popup({ title, subtitle, children }) {
  const [fade] = useState(() => new Animated.Value(0));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: FADE_MS, useNativeDriver: true }).start();
    const timer = setTimeout(() => setReady(true), TAP_DELAY_MS);
    return () => clearTimeout(timer);
  }, [fade]);
  return (
    <Animated.View style={[styles.overlay, { opacity: fade }]}>
      <View style={styles.content} pointerEvents={ready ? 'auto' : 'none'}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        {children}
      </View>
    </Animated.View>
  );
}

function Stat({ label, value, highlight }) {
  return (
    <View style={[styles.stat, highlight && styles.statHighlight]}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function StageCleared({ game, onNext, onReplay, onStartOver, onExit }) {
  const stage = STAGES[game.stage];
  const next = STAGES[game.stage + 1];
  const { seeds } = game.level;
  const won = game.status === GAME_STATUS.won;
  const title = won ? 'You made it home' : stage.kind === 'boss' ? `${stage.name} defeated` : `${stage.label} cleared`;
  return (
    <Popup title={title} subtitle={won ? `All ${WORLDS.length} worlds cleared` : null}>
      <View style={styles.stats}>
        <Stat label="Stage score" value={game.score - game.stageStartScore} />
        <Stat label="Seeds" value={`${seeds.filter((s) => s.taken).length}/${seeds.length}`} />
        <Stat label={`Life bonus (♥ ${game.lives})`} value={`+${game.lives * SCORE.lifeBonus}`} />
        <Stat label="Total score" value={game.score} highlight />
      </View>
      <View style={styles.buttons}>
        {won
          ? <Button label="Play again" onPress={onStartOver} />
          : <Button label={`Next: ${next.kind === 'boss' ? 'Boss fight' : next.label}`} onPress={onNext} />}
        <Button label="Replay" variant="ghost" onPress={onReplay} />
        {onExit && <Button label="All levels" variant="ghost" onPress={onExit} />}
      </View>
      {/* Kept well clear of the buttons, to avoid accidental taps */}
      <View style={styles.banner}>
        <BannerSlot />
      </View>
    </Popup>
  );
}

const VIDEO_LABEL = {
  ready: '▶ Watch video: +1 life',
  loading: 'Loading video…',
  unavailable: 'No video right now',
};

function GameOver({ game, onRevive, onRetry, onStartOver, onExit }) {
  const stage = STAGES[game.stage];
  const { video } = useAds();
  const [watching, setWatching] = useState(false);

  const watch = async () => {
    setWatching(true);
    const earned = await showRewardedVideo();
    setWatching(false);
    if (earned) onRevive();
  };

  return (
    <Popup title="The lantern went out" subtitle={`${stage.label}: ${stage.name}`}>
      <View style={styles.video}>
        <Button label={VIDEO_LABEL[video]} disabled={watching || video !== 'ready'} onPress={watch} />
      </View>
      <Text style={styles.note}>Carry on from your last checkpoint</Text>
      <View style={styles.buttons}>
        <Button label="Retry stage" variant="ghost" disabled={watching} onPress={onRetry} />
        {game.stage > 0 && (
          <Button label={`Start from ${STAGES[0].label}`} variant="ghost" disabled={watching} onPress={onStartOver} />
        )}
        {onExit && <Button label="All levels" variant="ghost" disabled={watching} onPress={onExit} />}
      </View>
    </Popup>
  );
}

/** Full-screen popup between stages: the score after a clear, or game over. */
export function StageOverlay({ game, onNext, onRetry, onRevive, onStartOver, onExit }) {
  switch (game.status) {
    case GAME_STATUS.cleared:
    case GAME_STATUS.won:
      return <StageCleared game={game} onNext={onNext} onReplay={onRetry} onStartOver={onStartOver} onExit={onExit} />;
    case GAME_STATUS.over:
      return <GameOver game={game} onRevive={onRevive} onRetry={onRetry} onStartOver={onStartOver} onExit={onExit} />;
    default:
      return null;
  }
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFill, backgroundColor: COLORS.overlay },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 12 },
  title: { color: COLORS.glow, fontSize: 30, fontWeight: '900', textAlign: 'center' },
  subtitle: { color: COLORS.paper, fontSize: 16, marginTop: 2, textAlign: 'center' },
  stats: { flexDirection: 'row', gap: 10, marginTop: 14 },
  stat: {
    minWidth: 112,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: COLORS.skyLow,
    borderWidth: 2,
    borderColor: COLORS.skyLow,
  },
  statHighlight: { borderColor: COLORS.glow },
  statValue: { color: COLORS.glow, fontSize: 22, fontWeight: '900' },
  statLabel: { color: COLORS.paper, fontSize: 12, fontWeight: '700' },
  buttons: { flexDirection: 'row', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginTop: 16 },
  banner: { marginTop: 24 },
  video: { marginTop: 16 },
  note: { color: COLORS.paper, fontSize: 13, marginTop: 6, opacity: 0.85 },
});
