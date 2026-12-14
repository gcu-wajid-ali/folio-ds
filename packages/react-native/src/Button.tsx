import type { ReactNode } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import { rnTheme } from './theme';

export type RNButtonVariant = 'primary' | 'secondary' | 'ghost';
export type RNButtonSize = 'sm' | 'md' | 'lg';

export type RNButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  children: ReactNode;
  variant?: RNButtonVariant;
  size?: RNButtonSize;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

const sizeStyles: Record<RNButtonSize, { minHeight: number; paddingHorizontal: number; fontSize: number }> =
  {
    sm: { minHeight: 32, paddingHorizontal: rnTheme.space[3], fontSize: 14 },
    md: { minHeight: 40, paddingHorizontal: rnTheme.space[4], fontSize: 16 },
    lg: { minHeight: 48, paddingHorizontal: rnTheme.space[6], fontSize: 18 },
  };

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled,
  style,
  textStyle,
  ...rest
}: RNButtonProps) {
  const sizing = sizeStyles[size];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        { minHeight: sizing.minHeight, paddingHorizontal: sizing.paddingHorizontal },
        variantStyles[variant],
        pressed && !disabled ? styles.pressed : null,
        disabled ? styles.disabled : null,
        style,
      ]}
      {...rest}
    >
      <Text style={[styles.label, { fontSize: sizing.fontSize }, labelStyles[variant], textStyle]}>
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: rnTheme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  label: {
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.88,
  },
  disabled: {
    opacity: 0.5,
  },
});

const variantStyles = StyleSheet.create({
  primary: {
    backgroundColor: rnTheme.color.seafoam[600],
  },
  secondary: {
    backgroundColor: rnTheme.color.white,
    borderColor: rnTheme.color.ink[200],
  },
  ghost: {
    backgroundColor: 'transparent',
  },
});

const labelStyles = StyleSheet.create({
  primary: {
    color: rnTheme.color.white,
  },
  secondary: {
    color: rnTheme.color.ink[800],
  },
  ghost: {
    color: rnTheme.color.seafoam[700],
  },
});
