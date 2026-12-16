import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { rnTheme } from './theme';

export type RNToastTone = 'info' | 'success' | 'warning' | 'danger';

export type RNToastOptions = {
  message: ReactNode;
  tone?: RNToastTone;
  duration?: number;
};

type ToastRecord = RNToastOptions & { id: string };

type ToastContextValue = {
  toast: (options: RNToastOptions) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const DISMISS_MS = 4000;

function ToastView({ toast, onDismiss }: { toast: ToastRecord; onDismiss: (id: string) => void }) {
  const duration = toast.duration ?? DISMISS_MS;
  const tone = toast.tone ?? 'info';

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), duration);
    return () => clearTimeout(timer);
  }, [duration, onDismiss, toast.id]);

  return (
    <View
      accessibilityRole="summary"
      style={[styles.toast, toneSurface[tone]]}
    >
      <Text style={[styles.message, toneText[tone]]}>{toast.message}</Text>
    </View>
  );
}

export type RNToastProviderProps = {
  children: ReactNode;
};

export function ToastProvider({ children }: RNToastProviderProps) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback((options: RNToastOptions) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setToasts((current) => [...current, { ...options, id }]);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <View style={styles.stack} pointerEvents="box-none">
        {toasts.map((item) => (
          <ToastView key={item.id} toast={item} onDismiss={dismiss} />
        ))}
      </View>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return ctx;
}

const styles = StyleSheet.create({
  stack: {
    position: 'absolute',
    bottom: rnTheme.space[6],
    right: rnTheme.space[4],
    left: rnTheme.space[4],
    alignItems: 'flex-end',
    gap: rnTheme.space[2],
    zIndex: 1000,
  },
  toast: {
    maxWidth: 360,
    borderWidth: 1,
    borderRadius: rnTheme.radius.md,
    paddingHorizontal: rnTheme.space[4],
    paddingVertical: rnTheme.space[3],
  },
  message: {
    fontSize: 14,
    lineHeight: 20,
  },
});

const toneSurface: Record<RNToastTone, { backgroundColor: string; borderColor: string }> = {
  info: {
    backgroundColor: rnTheme.color.white,
    borderColor: rnTheme.color.ink[200],
  },
  success: {
    backgroundColor: rnTheme.color.seafoam[100],
    borderColor: rnTheme.color.seafoam[200],
  },
  warning: {
    backgroundColor: rnTheme.color.amber[100],
    borderColor: rnTheme.color.amber[500],
  },
  danger: {
    backgroundColor: rnTheme.color.coral[100],
    borderColor: rnTheme.color.coral[400],
  },
};

const toneText: Record<RNToastTone, { color: string }> = {
  info: { color: rnTheme.color.ink[800] },
  success: { color: rnTheme.color.seafoam[700] },
  warning: { color: rnTheme.color.amber[600] },
  danger: { color: rnTheme.color.coral[600] },
};