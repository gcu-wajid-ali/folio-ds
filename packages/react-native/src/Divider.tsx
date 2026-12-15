import { View, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNDividerOrientation = 'horizontal' | 'vertical';

export type RNDividerProps = {
  orientation?: RNDividerOrientation;
};

export function Divider({ orientation = 'horizontal' }: RNDividerProps) {
  return (
    <View
      accessibilityRole="none"
      style={orientation === 'vertical' ? styles.vertical : styles.horizontal}
    />
  );
}

const styles = StyleSheet.create({
  horizontal: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
    backgroundColor: rnTheme.color.ink[200],
    marginVertical: rnTheme.space[4],
  },
  vertical: {
    width: StyleSheet.hairlineWidth,
    alignSelf: 'stretch',
    backgroundColor: rnTheme.color.ink[200],
    marginHorizontal: rnTheme.space[3],
  },
});
