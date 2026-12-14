import type { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNBadgeTone = 'neutral' | 'success' | 'warning' | 'danger';

export type RNBadgeProps = {
  tone?: RNBadgeTone;
  children: ReactNode;
};

export function Badge({ tone = 'neutral', children }: RNBadgeProps) {
  return (
    <View style={[styles.base, toneStyles[tone]]}>
      <Text style={[styles.label, toneLabelStyles[tone]]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    paddingHorizontal: rnTheme.space[2],
    paddingVertical: 2,
    borderRadius: rnTheme.radius.full,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
  },
});

const toneStyles = StyleSheet.create({
  neutral: { backgroundColor: rnTheme.color.ink[100] },
  success: { backgroundColor: rnTheme.color.seafoam[100] },
  warning: { backgroundColor: rnTheme.color.amber[100] },
  danger: { backgroundColor: rnTheme.color.coral[100] },
});

const toneLabelStyles = StyleSheet.create({
  neutral: { color: rnTheme.color.ink[700] },
  success: { color: rnTheme.color.seafoam[700] },
  warning: { color: rnTheme.color.amber[600] },
  danger: { color: rnTheme.color.coral[600] },
});
