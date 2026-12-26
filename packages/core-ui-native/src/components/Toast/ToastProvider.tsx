import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/useTheme';
import { Toast, type ToastTone } from './Toast';

export type ToastPlacement = 'top' | 'bottom';

export interface ToastOptions {
  /** Primary notification title. */
  title: string;
  /** Optional supporting description. */
  description?: string;
  /** Semantic tone. Defaults to `'neutral'`. */
  tone?: ToastTone;
  /** Auto-dismiss duration in ms. Set to `0` for persistent toast. Defaults to `4000`. */
  duration?: number;
  /** Optional action button label. */
  actionLabel?: string;
  /** Callback invoked when the action button is pressed. */
  onActionPress?: () => void;
}

export interface ToastRecord extends ToastOptions {
  id: string;
  tone: ToastTone;
  duration: number;
}

export interface ToastContextValue {
  /** Displays a toast and returns its generated ID. */
  show: (options: ToastOptions) => string;
  /** Dismisses a specific toast by ID. */
  dismiss: (id: string) => void;
  /** Dismisses all active toasts. */
  dismissAll: () => void;
  /** Currently active toasts. */
  toasts: readonly ToastRecord[];
}

const ToastContext = createContext<ToastContextValue | null>(null);

export interface ToastProviderProps {
  children: ReactNode;
  /** Screen edge where toasts appear. Defaults to `'bottom'`. */
  placement?: ToastPlacement;
  /** Maximum number of visible toasts at once. Defaults to `3`. */
  maxVisible?: number;
  /** Extra top offset in points added to safe-area top inset. Defaults to `0`. */
  offsetTop?: number;
  /** Extra bottom offset in points added to safe-area bottom inset. Defaults to `0`. */
  offsetBottom?: number;
}

export function ToastProvider({
  children,
  placement = 'bottom',
  maxVisible = 3,
  offsetTop = 0,
  offsetBottom = 0,
}: ToastProviderProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const counterRef = useRef(0);

  const clearTimer = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
  }, []);

  const dismiss = useCallback(
    (id: string) => {
      clearTimer(id);
      setToasts((prev) => prev.filter((item) => item.id !== id));
    },
    [clearTimer],
  );

  const dismissAll = useCallback(() => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current.clear();
    setToasts([]);
  }, []);

  const show = useCallback(
    (options: ToastOptions): string => {
      counterRef.current += 1;
      const id = `toast-${counterRef.current}`;
      const duration = options.duration ?? 4000;
      const record: ToastRecord = {
        ...options,
        id,
        tone: options.tone ?? 'neutral',
        duration,
      };

      setToasts((prev) => [...prev, record]);

      if (duration > 0) {
        const timer = setTimeout(() => {
          dismiss(id);
        }, duration);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismiss],
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const value = useMemo<ToastContextValue>(
    () => ({ show, dismiss, dismissAll, toasts }),
    [show, dismiss, dismissAll, toasts],
  );

  const visibleToasts = toasts.slice(-Math.max(1, maxVisible));

  return (
    <ToastContext.Provider value={value}>
      <View style={styles.root}>
        {children}
        {visibleToasts.length > 0 ? (
          <View
            testID="toast-viewport"
            pointerEvents="box-none"
            style={[
              styles.viewport,
              placement === 'top'
                ? { top: insets.top + theme.spacing.sm + offsetTop }
                : { bottom: insets.bottom + theme.spacing.sm + offsetBottom },
              { padding: theme.spacing.md, gap: theme.spacing.sm, zIndex: theme.zIndex.toast },
            ]}
          >
            {visibleToasts.map((item) => (
              <Toast
                key={item.id}
                testID={item.id}
                title={item.title}
                description={item.description}
                tone={item.tone}
                actionLabel={item.actionLabel}
                onActionPress={item.onActionPress}
                onDismiss={() => dismiss(item.id)}
              />
            ))}
          </View>
        ) : null}
      </View>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider.');
  }
  return context;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  viewport: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
});
