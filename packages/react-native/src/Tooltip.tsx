import type { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

/**
 * Native affordance: static caption under the trigger (no hover on touch devices).
 */
export type RNTooltipProps = {
  content: ReactNode;
  children: ReactNode;
};

export function Tooltip({ content, children }: RNTooltipProps) {
  return (
    <View style={styles.root}>
      {children}
      <Text style={styles.caption} accessibilityRole="text">
        {content}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    gap: rnTheme.space[1],
  },
  caption: {
    fontSize: 12,
    color: rnTheme.color.ink[500],
    textAlign: 'center',
  },
});