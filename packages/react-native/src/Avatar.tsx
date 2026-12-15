import { View, Text, Image, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNAvatarSize = 'sm' | 'md' | 'lg';

export type RNAvatarProps = {
  name: string;
  src?: string;
  size?: RNAvatarSize;
};

const sizes: Record<RNAvatarSize, number> = {
  sm: 32,
  md: 40,
  lg: 56,
};

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ''}${parts[1]![0] ?? ''}`.toUpperCase();
}

export function Avatar({ name, src, size = 'md' }: RNAvatarProps) {
  const dim = sizes[size];

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={name}
      style={[styles.base, { width: dim, height: dim, borderRadius: dim / 2 }]}
    >
      {src ? (
        <Image source={{ uri: src }} style={{ width: dim, height: dim, borderRadius: dim / 2 }} />
      ) : (
        <Text style={[styles.text, { fontSize: dim * 0.32 }]}>{initials(name)}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: rnTheme.color.seafoam[100],
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  text: {
    color: rnTheme.color.seafoam[700],
    fontWeight: '600',
  },
});
