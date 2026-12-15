import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, type ViewStyle } from 'react-native';
import { rnTheme } from './theme';

export type RNSkeletonProps = {
  width?: number | `${number}%`;
  height?: number;
  circle?: boolean;
  style?: ViewStyle;
};

export function Skeleton({
  width = '100%',
  height = 16,
  circle = false,
  style,
}: RNSkeletonProps) {
  const opacity = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.45, duration: 700, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  const sizeStyle: ViewStyle = circle
    ? {
        width: typeof width === 'number' ? width : 40,
        height: typeof width === 'number' ? width : 40,
        borderRadius: rnTheme.radius.full,
      }
    : {
        width,
        height,
        borderRadius: rnTheme.radius.md,
      };

  return (
    <Animated.View
      accessible={false}
      style={[styles.base, sizeStyle, { opacity }, style]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: rnTheme.color.ink[100],
  },
});
