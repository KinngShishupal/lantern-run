import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '../../constants';
import { HeroFigure } from '../art/Figures';
import { Button } from '../ui/Button';

/** Shown over the level select screen when Google Play has a newer version. */
export function UpdatePopup({ onUpdate, onLater }) {
  return (
    <View style={styles.overlay} accessibilityViewIsModal>
      <View style={styles.card}>
        <HeroFigure height={110} />
        <View style={styles.body}>
          <Text style={styles.title}>Update available</Text>
          <Text style={styles.text}>
            A new version of Lantern Run is ready. Your progress is kept.
          </Text>
          <View style={styles.buttons}>
            <Button label="Update now" onPress={onUpdate} />
            <Button label="Later" variant="ghost" onPress={onLater} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: COLORS.overlay,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    maxWidth: 520,
    padding: 22,
    borderRadius: 22,
    backgroundColor: COLORS.skyLow,
    borderWidth: 2,
    borderColor: COLORS.glow,
  },
  body: { flexShrink: 1 },
  title: { color: COLORS.glow, fontSize: 26, fontWeight: '900' },
  text: { color: COLORS.paper, fontSize: 16, fontWeight: '600', marginTop: 4 },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 16 },
});
