import type { ReactNode } from 'react';
import { View, Text, StyleSheet, type ViewProps } from 'react-native';
import { rnTheme } from './theme';

export type RNCardProps = ViewProps & {
  title?: ReactNode;
  children: ReactNode;
};

export function Card({ title, children, style, ...rest }: RNCardProps) {
  return (
    <View style={[styles.card, style]} {...rest}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      <View>{typeof children === 'string' ? <Text style={styles.body}>{children}</Text> : children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: rnTheme.color.white,
    borderWidth: 1,
    borderColor: rnTheme.color.ink[100],
    borderRadius: rnTheme.radius.lg,
    padding: rnTheme.space[6],
    shadowColor: rnTheme.color.ink[950],
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: rnTheme.color.ink[900],
    marginBottom: rnTheme.space[2],
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: rnTheme.color.ink[600],
  },
});
