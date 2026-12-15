import type { ReactNode } from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNCheckboxProps = {
  label: ReactNode;
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  disabled?: boolean;
};

export function Checkbox({ label, checked, onCheckedChange, disabled }: RNCheckboxProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: Boolean(disabled) }}
      disabled={disabled}
      onPress={() => onCheckedChange(!checked)}
      style={[styles.row, disabled ? styles.disabled : null]}
    >
      <View style={[styles.box, checked ? styles.boxOn : null]}>
        {checked ? <Text style={styles.mark}>✓</Text> : null}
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
  box: {
    width: 18,
    height: 18,
    marginTop: 2,
    borderWidth: 1.5,
    borderColor: rnTheme.color.ink[300],
    borderRadius: rnTheme.radius.sm,
    backgroundColor: rnTheme.color.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxOn: {
    backgroundColor: rnTheme.color.seafoam[600],
    borderColor: rnTheme.color.seafoam[600],
  },
  mark: {
    color: rnTheme.color.white,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 14,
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
