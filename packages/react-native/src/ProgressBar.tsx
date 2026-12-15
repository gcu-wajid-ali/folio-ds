import { View, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNProgressBarProps = {
  value: number;
  max?: number;
  label?: string;
};

export function ProgressBar({ value, max = 100, label = 'Progress' }: RNProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(Math.max(Number(value) || 0, 0), safeMax);
  const ratio = clamped / safeMax;

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: safeMax, now: clamped }}
      style={styles.track}
    >
      <View style={[styles.bar, { flexGrow: ratio, flexBasis: 0 }]} />
      <View style={{ flexGrow: 1 - ratio, flexBasis: 0 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    minWidth: 240,
    height: 8,
    borderRadius: rnTheme.radius.full,
    backgroundColor: rnTheme.color.ink[100],
    overflow: 'hidden',
    flexDirection: 'row',
  },
  bar: {
    height: '100%',
    borderRadius: rnTheme.radius.full,
    backgroundColor: rnTheme.color.seafoam[600],
  },
});
