import type { ReactNode } from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNRadioProps = {
  label: ReactNode;
  selected: boolean;
  onSelect: () => void;
  disabled?: boolean;
};

export function Radio({ label, selected, onSelect, disabled }: RNRadioProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled: Boolean(disabled) }}
      disabled={disabled}
      onPress={onSelect}
      style={[styles.row, disabled ? styles.disabled : null]}
    >
      <View style={[styles.outer, selected ? styles.outerOn : null]}>
        {selected ? <View style={styles.inner} /> : null}
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: rnTheme.space[3],
  },
  outer: {
    width: 18,
    height: 18,
    marginTop: 2,
    borderRadius: rnTheme.radius.full,
    borderWidth: 1.5,
    borderColor: rnTheme.color.ink[300],
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: rnTheme.color.white,
  },
  outerOn: {
    borderColor: rnTheme.color.seafoam[600],
  },
  inner: {
    width: 8,
    height: 8,
    borderRadius: rnTheme.radius.full,
    backgroundColor: rnTheme.color.seafoam[600],
  },
  label: {
    flex: 1,
    fontSize: 16,
    color: rnTheme.color.ink[800],
  },
  disabled: {
    opacity: 0.5,
  },
});
