import { color, semantic, semanticDark } from '@folio-ds/tokens';

export { semantic, semanticDark };

/** Numeric spacing scale for React Native (mirrors token space keys). */
export const space = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;

export const radius = {
  none: 0,
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 9999,
} as const;

export const rnTheme = {
  color,
  semantic,
  semanticDark,
  space,
  radius,
} as const;
