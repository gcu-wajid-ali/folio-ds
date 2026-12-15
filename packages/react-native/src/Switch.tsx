import type { ReactNode } from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNSwitchProps = {
  label: ReactNode;
  value: boolean;
  onValueChange: (next: boolean) => void;
  disabled?: boolean;
};

export function Switch({ label, value, onValueChange, disabled }: RNSwitchProps) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled: Boolean(disabled) }}
      disabled={disabled}
      onPress={() => onValueChange(!value)}
      style={[styles.row, disabled ? styles.disabled : null]}
    >
      <View style={[styles.track, value ? styles.trackOn : null]}>
        <View style={[styles.thumb, value ? styles.thumbOn : null]} />
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rnTheme.space[3],
  },
  track: {
    width: 44,
    height: 24,
    borderRadius: rnTheme.radius.full,
    backgroundColor: rnTheme.color.ink[200],
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  trackOn: {
    backgroundColor: rnTheme.color.seafoam[600],
  },
  thumb: {
    width: 20,
    height: 20,
    borderRadius: rnTheme.radius.full,
    backgroundColor: rnTheme.color.white,
  },
  thumbOn: {
    alignSelf: 'flex-end',
  },
  label: {
    fontSize: 16,
    color: rnTheme.color.ink[800],
  },
  disabled: {
    opacity: 0.5,
  },
});
