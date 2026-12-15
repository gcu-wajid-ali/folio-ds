import { View, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNProgressBarProps = {
  value: number;
  max?: number;
  label?: string;
};

export function ProgressBar({ value, max = 100, label = 'Progress' }: RNProgressBarProps) {
  const clamped = Math.max(0, Math.min(value, max));
  const percent = max === 0 ? 0 : (clamped / max) * 100;

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max, now: clamped }}
      style={styles.track}
    >
      <View style={[styles.bar, { width: `${percent}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    height: 8,
    borderRadius: rnTheme.radius.full,
    backgroundColor: rnTheme.color.ink[100],
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: rnTheme.radius.full,
    backgroundColor: rnTheme.color.seafoam[600],
  },
});
