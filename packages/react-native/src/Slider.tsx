import type { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

/**
 * Lightweight slider without native community deps.
 * Tap/drag tracks via simple stepped buttons for portfolio demos.
 * For production apps, swap the control surface for @react-native-community/slider.
 */
export type RNSliderProps = {
  label: ReactNode;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange: (next: number) => void;
  showValue?: boolean;
};

export function Slider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  showValue = true,
}: RNSliderProps) {
  const safeMax = max > min ? max : min + 1;
  const clamped = Math.min(Math.max(value, min), safeMax);
  const ratio = (clamped - min) / (safeMax - min);

  const nudge = (delta: number) => {
    const next = Math.min(Math.max(clamped + delta, min), safeMax);
    onValueChange(Number(next.toFixed(4)));
  };

  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={typeof label === 'string' ? label : 'Slider'}
      accessibilityValue={{ min, max: safeMax, now: clamped }}
      style={styles.root}
    >
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {showValue ? <Text style={styles.value}>{clamped}</Text> : null}
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { flexGrow: ratio, flexBasis: 0 }]} />
        <View style={{ flexGrow: 1 - ratio, flexBasis: 0 }} />
      </View>
      <View style={styles.controls}>
        <Text style={styles.control} onPress={() => nudge(-step)}>
          −
        </Text>
        <Text style={styles.control} onPress={() => nudge(step)}>
          +
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: '100%',
    minWidth: 220,
    gap: rnTheme.space[2],
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 14,
    color: rnTheme.color.ink[800],
  },
  value: {
    fontSize: 14,
    color: rnTheme.color.ink[600],
  },
  track: {
    height: 8,
    borderRadius: rnTheme.radius.full,
    backgroundColor: rnTheme.color.ink[100],
    overflow: 'hidden',
    flexDirection: 'row',
  },
  fill: {
    height: '100%',
    backgroundColor: rnTheme.color.seafoam[600],
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: rnTheme.space[4],
  },
  control: {
    fontSize: 22,
    fontWeight: '600',
    color: rnTheme.color.seafoam[700],
    paddingHorizontal: rnTheme.space[2],
  },
});
