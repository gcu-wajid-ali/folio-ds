import { View, TextInput, Text, StyleSheet, type TextInputProps } from 'react-native';
import { rnTheme } from './theme';

export type RNSearchFieldProps = TextInputProps & {
  label?: string;
};

export function SearchField({
  label = 'Search',
  placeholder = 'Search…',
  style,
  ...rest
}: RNSearchFieldProps) {
  return (
    <View style={styles.root}>
      <Text style={styles.icon} accessibilityElementsHidden>
        ⌕
      </Text>
      <TextInput
        accessibilityLabel={label}
        placeholder={placeholder}
        placeholderTextColor={rnTheme.color.ink[400]}
        style={[styles.input, style]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: '100%',
    minWidth: 220,
    justifyContent: 'center',
  },
  icon: {
    position: 'absolute',
    left: rnTheme.space[3],
    zIndex: 1,
    color: rnTheme.color.ink[400],
  },
  input: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: rnTheme.color.ink[200],
    borderRadius: rnTheme.radius.md,
    paddingLeft: 36,
    paddingRight: rnTheme.space[3],
    fontSize: 16,
    color: rnTheme.color.ink[900],
    backgroundColor: rnTheme.color.white,
  },
});
