import type { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNAlertTone = 'info' | 'success' | 'warning' | 'danger';

export type RNAlertProps = {
  tone?: RNAlertTone;
  title?: ReactNode;
  children: ReactNode;
};

export function Alert({ tone = 'info', title, children }: RNAlertProps) {
  return (
    <View
      accessibilityRole="summary"
      style={[styles.base, toneStyles[tone]]}
    >
      {title ? <Text style={[styles.title, toneText[tone]]}>{title}</Text> : null}
      <Text style={[styles.body, toneText[tone]]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderRadius: rnTheme.radius.md,
    paddingHorizontal: rnTheme.space[4],
    paddingVertical: rnTheme.space[3],
    gap: rnTheme.space[1],
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
  },
});

const toneStyles = StyleSheet.create({
  info: {
    backgroundColor: rnTheme.color.ink[50],
    borderColor: rnTheme.color.ink[200],
  },
  success: {
    backgroundColor: rnTheme.color.seafoam[100],
    borderColor: rnTheme.color.seafoam[200],
  },
  warning: {
    backgroundColor: rnTheme.color.amber[100],
    borderColor: '#F0D48A',
  },
  danger: {
    backgroundColor: rnTheme.color.coral[100],
    borderColor: '#F5C2BA',
  },
});

const toneText = StyleSheet.create({
  info: { color: rnTheme.color.ink[800] },
  success: { color: rnTheme.color.seafoam[700] },
  warning: { color: rnTheme.color.amber[600] },
  danger: { color: rnTheme.color.coral[600] },
});
