import type { ReactNode } from 'react';
import { View, Text, TextInput, StyleSheet, type TextInputProps } from 'react-native';
import { rnTheme } from './theme';

export type RNTextAreaProps = TextInputProps & {
  label: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
};

export function TextArea({
  label,
  error,
  hint,
  style,
  editable = true,
  ...rest
}: RNTextAreaProps) {
  const invalid = Boolean(error);

  return (
    <View style={styles.root}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        multiline
        textAlignVertical="top"
        style={[
          styles.input,
          invalid ? styles.inputInvalid : null,
          !editable ? styles.disabled : null,
          style,
        ]}
        placeholderTextColor={rnTheme.color.ink[400]}
        editable={editable}
        {...rest}
      />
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
  input: {
    minHeight: 96,
    borderWidth: 1,
    borderColor: rnTheme.color.ink[200],
    borderRadius: rnTheme.radius.md,
    paddingHorizontal: rnTheme.space[3],
    paddingVertical: rnTheme.space[2],
    fontSize: 16,
    color: rnTheme.color.ink[900],
    backgroundColor: rnTheme.color.white,
  },
  inputInvalid: {
    borderColor: rnTheme.color.coral[500],
  },
  disabled: {
    opacity: 0.5,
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
