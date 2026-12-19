import { useState, type ReactNode } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNAccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
};

export type RNAccordionProps = {
  items: RNAccordionItem[];
  defaultOpenIds?: string[];
  allowMultiple?: boolean;
};

export function Accordion({
  items,
  defaultOpenIds = [],
  allowMultiple = false,
}: RNAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(() => [...defaultOpenIds]);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) return prev.filter((itemId) => itemId !== id);
      if (allowMultiple) return [...prev, id];
      return [id];
    });
  };

  return (
    <View style={styles.root}>
      {items.map((item) => {
        const open = openIds.includes(item.id);
        return (
          <View key={item.id} style={styles.item}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: open, disabled: Boolean(item.disabled) }}
              disabled={item.disabled}
              onPress={() => toggle(item.id)}
              style={styles.trigger}
            >
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.icon}>{open ? '−' : '+'}</Text>
            </Pressable>
            {open ? (
              <View style={styles.panel}>
                {typeof item.content === 'string' ? (
                  <Text style={styles.panelText}>{item.content}</Text>
                ) : (
                  item.content
                )}
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: '100%',
    borderWidth: 1,
    borderColor: rnTheme.color.ink[200],
    borderRadius: rnTheme.radius.md,
    overflow: 'hidden',
    backgroundColor: rnTheme.color.white,
  },
  item: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: rnTheme.color.ink[200],
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: rnTheme.space[3],
    paddingHorizontal: rnTheme.space[4],
    paddingVertical: rnTheme.space[3],
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: rnTheme.color.ink[900],
  },
  icon: {
    fontSize: 18,
    color: rnTheme.color.seafoam[700],
  },
  panel: {
    paddingHorizontal: rnTheme.space[4],
    paddingBottom: rnTheme.space[4],
  },
  panelText: {
    fontSize: 14,
    lineHeight: 20,
    color: rnTheme.color.ink[600],
  },
});
