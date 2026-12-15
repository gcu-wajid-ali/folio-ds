import type { ReactNode } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNChipProps = {
  children: ReactNode;
  selected?: boolean;
  onRemove?: () => void;
};

export function Chip({ children, selected = false, onRemove }: RNChipProps) {
  return (
    <View style={[styles.chip, selected ? styles.selected : null]}>
      <Text style={[styles.label, selected ? styles.labelSelected : null]}>{children}</Text>
      {onRemove ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Remove" onPress={onRemove}>
          <Text style={styles.remove}>×</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: rnTheme.space[2],
    paddingHorizontal: rnTheme.space[3],
    paddingVertical: 4,
    borderRadius: rnTheme.radius.full,
    borderWidth: 1,
    borderColor: rnTheme.color.ink[200],
    backgroundColor: rnTheme.color.white,
  },
  selected: {
    backgroundColor: rnTheme.color.seafoam[100],
    borderColor: rnTheme.color.seafoam[300],
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: rnTheme.color.ink[800],
  },
  labelSelected: {
    color: rnTheme.color.seafoam[700],
  },
  remove: {
    fontSize: 16,
    color: rnTheme.color.ink[500],
  },
});
