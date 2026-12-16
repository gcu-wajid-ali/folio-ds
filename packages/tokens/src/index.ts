/**
 * Folio DS — design tokens
 * Original token set (slate + seafoam). Not derived from any employer system.
 */

export const color = {
  ink: {
    950: '#0B1220',
    900: '#121A2B',
    800: '#1C2740',
    700: '#2A3957',
    600: '#3D4F73',
    500: '#5B6B8C',
    400: '#8490A8',
    300: '#A8B2C4',
    200: '#CDD3DE',
    100: '#E8EBF1',
    50: '#F5F7FA',
  },
  seafoam: {
    700: '#0F6B5C',
    600: '#148574',
    500: '#1A9B87',
    400: '#2DB8A1',
    300: '#6DD4C2',
    200: '#A8E8DC',
    100: '#D7F5EF',
  },
  coral: {
    600: '#C44B3A',
    500: '#E05A47',
    400: '#F07A6A',
    100: '#FDE8E5',
  },
  amber: {
    600: '#B8860B',
    500: '#D4A017',
    100: '#FFF4D6',
  },
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export const space = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
} as const;

export const radius = {
  none: '0px',
  sm: '6px',
  md: '10px',
  lg: '14px',
  xl: '20px',
  full: '9999px',
} as const;

export const fontFamily = {
  sans: '"DM Sans", "Segoe UI", system-ui, -apple-system, sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
} as const;

export const fontSize = {
  xs: '12px',
  sm: '14px',
  md: '16px',
  lg: '18px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '30px',
  '4xl': '36px',
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const lineHeight = {
  tight: '1.2',
  snug: '1.35',
  normal: '1.5',
  relaxed: '1.65',
} as const;

export const elevation = {
  none: 'none',
  sm: '0 1px 2px rgba(11, 18, 32, 0.06), 0 1px 3px rgba(11, 18, 32, 0.08)',
  md: '0 4px 12px rgba(11, 18, 32, 0.08), 0 2px 4px rgba(11, 18, 32, 0.04)',
  lg: '0 12px 28px rgba(11, 18, 32, 0.12), 0 4px 8px rgba(11, 18, 32, 0.06)',
} as const;

export const motion = {
  fast: '120ms',
  normal: '200ms',
  slow: '320ms',
  easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
} as const;

/** Semantic colours for surfaces and feedback (light theme defaults). */
export const semantic = {
  bg: color.ink[50],
  bgElevated: color.white,
  fg: color.ink[900],
  fgMuted: color.ink[500],
  border: color.ink[200],
  accent: color.seafoam[500],
  accentHover: color.seafoam[600],
  danger: color.coral[600],
  dangerBg: color.coral[100],
  success: color.seafoam[700],
  successBg: color.seafoam[100],
  warning: color.amber[600],
  warningBg: color.amber[100],
  focusRing: color.seafoam[100],
} as const;

/** Semantic colours when `data-folio-theme="dark"` is set. */
export const semanticDark = {
  bg: color.ink[950],
  bgElevated: color.ink[800],
  fg: color.ink[50],
  fgMuted: color.ink[400],
  border: color.ink[700],
  accent: color.seafoam[400],
  accentHover: color.seafoam[300],
  danger: color.coral[400],
  dangerBg: color.ink[900],
  success: color.seafoam[300],
  successBg: color.seafoam[700],
  warning: color.amber[500],
  warningBg: color.ink[800],
  focusRing: color.seafoam[700],
} as const;

export const theme = {
  color,
  space,
  radius,
  fontFamily,
  fontSize,
  fontWeight,
  lineHeight,
  elevation,
  motion,
  semantic,
} as const;

export type FolioTheme = typeof theme;

/** Flat CSS custom-property map for web apps / Storybook */
export function toCssVariables(prefix = 'folio'): Record<string, string> {
  const vars: Record<string, string> = {};

  const walk = (obj: Record<string, unknown>, path: string[]) => {
    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === 'string') {
        vars[`--${prefix}-${[...path, key].join('-')}`] = value;
      } else if (value && typeof value === 'object') {
        walk(value as Record<string, unknown>, [...path, key]);
      }
    }
  };

  walk(theme as unknown as Record<string, unknown>, []);
  return vars;
}

function semanticToCssBlock(
  semanticMap: Record<string, string>,
  prefix: string,
  selector: string,
): string {
  const lines = Object.entries(semanticMap)
    .map(([key, value]) => `  --${prefix}-semantic-${key}: ${value};`)
    .join('\n');
  return `${selector} {\n${lines}\n}\n`;
}

export function cssVariablesAsString(prefix = 'folio'): string {
  const vars = toCssVariables(prefix);
  const body = Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n');
  const dark = semanticToCssBlock(semanticDark, prefix, `[data-folio-theme="dark"]`);
  return `:root {\n${body}\n}\n${dark}`;
}
