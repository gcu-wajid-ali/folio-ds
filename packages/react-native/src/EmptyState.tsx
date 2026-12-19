import type { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNEmptyStateProps = {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
};

export function EmptyState({ title, description, icon, action }: RNEmptyStateProps) {
  return (
    <View style={styles.root} accessibilityRole="summary">
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
      {action ? <View style={styles.action}>{action}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    paddingHorizontal: rnTheme.space[6],
    paddingVertical: rnTheme.space[8],
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: rnTheme.color.ink[200],
    borderRadius: rnTheme.radius.lg,
    backgroundColor: rnTheme.color.ink[50],
  },
  icon: {
    marginBottom: rnTheme.space[3],
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: rnTheme.color.ink[900],
    textAlign: 'center',
  },
  description: {
    marginTop: rnTheme.space[2],
    fontSize: 14,
    lineHeight: 20,
    color: rnTheme.color.ink[500],
    textAlign: 'center',
  },
  action: {
    marginTop: rnTheme.space[4],
  },
});
