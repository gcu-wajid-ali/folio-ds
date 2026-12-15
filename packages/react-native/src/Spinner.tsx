import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNSpinnerSize = 'sm' | 'md' | 'lg';

export type RNSpinnerProps = {
  size?: RNSpinnerSize;
  label?: string;
};

const map: Record<RNSpinnerSize, 'small' | 'large'> = {
  sm: 'small',
  md: 'small',
  lg: 'large',
};

export function Spinner({ size = 'md', label = 'Loading' }: RNSpinnerProps) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      style={styles.wrap}
    >
      <ActivityIndicator size={map[size]} color={rnTheme.color.seafoam[600]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
