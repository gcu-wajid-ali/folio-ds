import type { ReactNode } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { rnTheme } from './theme';

export type RNIconButtonSize = 'sm' | 'md' | 'lg';

export type RNIconButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  children: ReactNode;
  size?: RNIconButtonSize;
  style?: StyleProp<ViewStyle>;
};

const dims: Record<RNIconButtonSize, number> = { sm: 32, md: 40, lg: 48 };

export function IconButton({
  label,
  children,
  size = 'md',
  disabled,
  style,
  ...rest
}: RNIconButtonProps) {
  const dim = dims[size];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        { width: dim, height: dim, borderRadius: rnTheme.radius.md },
        pressed && !disabled ? styles.pressed : null,
        disabled ? styles.disabled : null,
        style,
      ]}
      {...rest}
    >
      {typeof children === 'string' ? <Text style={styles.text}>{children}</Text> : children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: rnTheme.color.ink[50],
  },
  text: {
    color: rnTheme.color.ink[800],
    fontWeight: '600',
  },
  pressed: {
    backgroundColor: rnTheme.color.ink[100],
  },
  disabled: {
    opacity: 0.5,
  },
});
