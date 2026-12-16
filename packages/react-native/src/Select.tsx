import type { ReactNode } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNSelectOption = {
  value: string;
  label: ReactNode;
};

export type RNSelectProps = {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  options: RNSelectOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  enabled?: boolean;
};

function labelText(option: RNSelectOption): string {
  return typeof option.label === 'string' ? option.label : option.value;
}

export function Select({
  label,
  hint,
  error,
  options,
  value,
  onValueChange,
  enabled = true,
}: RNSelectProps) {
  const invalid = Boolean(error);
  const currentValue = value ?? options[0]?.value ?? '';
  const selected = options.find((o) => o.value === currentValue) ?? options[0];

  const cycle = () => {
    if (!enabled || options.length === 0) return;
    const idx = options.findIndex((o) => o.value === currentValue);
    const next = options[(idx + 1) % options.length];
    onValueChange?.(next.value);
  };

  return (
    <View style={styles.root}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !enabled }}
        accessibilityLabel={
          typeof label === 'string' ? `${label}, ${labelText(selected)}` : labelText(selected)
        }
        disabled={!enabled}
        onPress={cycle}
        style={({ pressed }) => [
          styles.control,
          invalid ? styles.controlInvalid : null,
          !enabled ? styles.disabled : null,
          pressed && enabled ? styles.pressed : null,
        ]}
      >
        <Text style={styles.value}>{selected ? labelText(selected) : '—'}</Text>
        <Text style={styles.chevron}>▾</Text>
      </Pressable>
      {error ? <Text style={styles.error}>{error}</Text> : hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: rnTheme.space[2],
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: rnTheme.color.ink[800],
  },
  control: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: rnTheme.color.ink[200],
    borderRadius: rnTheme.radius.md,
    paddingHorizontal: rnTheme.space[3],
    paddingVertical: rnTheme.space[2],
    backgroundColor: rnTheme.color.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  controlInvalid: {
    borderColor: rnTheme.color.coral[500],
  },
  pressed: {
    borderColor: rnTheme.color.seafoam[500],
  },
  disabled: {
    opacity: 0.5,
  },
  value: {
    fontSize: 16,
    color: rnTheme.color.ink[900],
    flex: 1,
  },
  chevron: {
    fontSize: 14,
    color: rnTheme.color.ink[500],
    marginLeft: rnTheme.space[2],
  },
  hint: {
    fontSize: 12,
    color: rnTheme.color.ink[500],
  },
  error: {
    fontSize: 12,
    color: rnTheme.color.coral[600],
  },
});