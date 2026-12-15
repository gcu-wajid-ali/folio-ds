import type { ReactNode } from 'react';
import { Modal as RNModal, View, Text, Pressable, StyleSheet } from 'react-native';
import { rnTheme } from './theme';
import { Button } from './Button';

export type RNModalProps = {
  open: boolean;
  title: ReactNode;
  children: ReactNode;
  onClose: () => void;
  primaryAction?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
};

export function Modal({
  open,
  title,
  children,
  onClose,
  primaryAction,
  secondaryAction,
}: RNModalProps) {
  return (
    <RNModal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={(event) => event.stopPropagation()}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.body}>{children}</Text>
          <View style={styles.actions}>
            {secondaryAction ? (
              <Button variant="secondary" onPress={secondaryAction.onClick}>
                {secondaryAction.label}
              </Button>
            ) : null}
            {primaryAction ? (
              <Button onPress={primaryAction.onClick}>{primaryAction.label}</Button>
            ) : (
              <Button variant="secondary" onPress={onClose}>
                Close
              </Button>
            )}
          </View>
        </Pressable>
      </Pressable>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(11, 18, 32, 0.48)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: rnTheme.space[6],
  },
  card: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: rnTheme.color.white,
    borderRadius: rnTheme.radius.lg,
    padding: rnTheme.space[6],
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: rnTheme.color.ink[900],
    marginBottom: rnTheme.space[2],
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: rnTheme.color.ink[600],
    marginBottom: rnTheme.space[6],
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: rnTheme.space[2],
  },
});
