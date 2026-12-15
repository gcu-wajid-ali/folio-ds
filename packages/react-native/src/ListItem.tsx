import type { ReactNode } from 'react';
import { Pressable, View, Text, StyleSheet, type ViewProps } from 'react-native';
import { rnTheme } from './theme';

export type RNListItemProps = ViewProps & {
  title: ReactNode;
  subtitle?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  onPress?: () => void;
};

export function ListItem({
  title,
  subtitle,
  leading,
  trailing,
  onPress,
  style,
  ...rest
}: RNListItemProps) {
  const body = (
    <>
      {leading}
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {trailing}
    </>
  );

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [styles.row, pressed ? styles.pressed : null, style]}
        {...rest}
      >
        {body}
      </Pressable>
    );
  }

  return (
    <View style={[styles.row, style]} {...rest}>
      {body}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rnTheme.space[3],
    paddingHorizontal: rnTheme.space[4],
    paddingVertical: rnTheme.space[3],
    borderRadius: rnTheme.radius.md,
  },
  pressed: {
    backgroundColor: rnTheme.color.ink[50],
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: rnTheme.color.ink[900],
  },
  subtitle: {
    marginTop: 2,
    fontSize: 14,
    color: rnTheme.color.ink[500],
  },
});
