import { View, Pressable, Text, StyleSheet, ScrollView } from 'react-native';
import { rnTheme } from './theme';

export type RNTabItem = {
  id: string;
  label: string;
  disabled?: boolean;
};

export type RNTabsProps = {
  items: RNTabItem[];
  value: string;
  onValueChange: (id: string) => void;
};

export function Tabs({ items, value, onValueChange }: RNTabsProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {items.map((item) => {
        const selected = value === item.id;
        return (
          <Pressable
            key={item.id}
            accessibilityRole="tab"
            accessibilityState={{ selected, disabled: Boolean(item.disabled) }}
            disabled={item.disabled}
            onPress={() => onValueChange(item.id)}
            style={[styles.tab, selected ? styles.tabSelected : null]}
          >
            <Text style={[styles.label, selected ? styles.labelSelected : null]}>{item.label}</Text>
          </Pressable>
        );
      })}
      <View style={styles.underline} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: rnTheme.color.ink[200],
    gap: rnTheme.space[1],
  },
  tab: {
    paddingHorizontal: rnTheme.space[4],
    paddingVertical: rnTheme.space[3],
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabSelected: {
    borderBottomColor: rnTheme.color.seafoam[600],
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: rnTheme.color.ink[500],
  },
  labelSelected: {
    color: rnTheme.color.seafoam[700],
  },
  underline: {
    height: 0,
  },
});
