import React, { type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { useThemedStyles } from '../../theme/useThemedStyles';
import { Alert } from '../Alert';
import { EmptyState } from '../EmptyState';
import { OfflineBanner } from '../OfflineBanner';
import { Skeleton } from '../Skeleton';

export type StateBoundaryStatus = 'ready' | 'loading' | 'empty' | 'error' | 'offline';

export interface StateBoundaryProps {
  /** Current async/screen state. */
  status: StateBoundaryStatus;
  /** Content rendered when `status === 'ready'` (or below the banner when offline). */
  children?: ReactNode;
  /** Custom loading view; defaults to a `Skeleton` stack. */
  loadingContent?: ReactNode;
  /** Number of text lines in the default loading skeleton. Defaults to `3`. */
  loadingLines?: number;
  /** Title for the default `EmptyState`. Defaults to `'Sin datos'`. */
  emptyTitle?: string;
  /** Description for the default `EmptyState`. */
  emptyDescription?: string;
  /** Optional icon for the default `EmptyState`. */
  emptyIcon?: ReactNode;
  /** Primary action label for the default `EmptyState`. */
  emptyActionLabel?: string;
  /** Primary action callback for the default `EmptyState`. */
  onEmptyAction?: () => void;
  /** Custom empty view overriding `EmptyState`. */
  emptyContent?: ReactNode;
  /** Title for the default error `Alert`. Defaults to `'Ocurrió un error'`. */
  errorTitle?: string;
  /** Description for the default error `Alert`. */
  errorDescription?: string;
  /** Retry button label for error and offline states. Defaults to `'Reintentar'`. */
  retryLabel?: string;
  /** Retry callback for error and offline states. */
  onRetry?: () => void;
  /** Custom error view overriding `Alert`. */
  errorContent?: ReactNode;
  /** Custom message for the default `OfflineBanner`. */
  offlineMessage?: string;
  /** Custom action label for the default `OfflineBanner`. */
  offlineActionLabel?: string;
  /** Custom offline banner overriding `OfflineBanner`. */
  offlineContent?: ReactNode;
  /** Keeps rendering `children` below the `OfflineBanner` when offline. Defaults to `true`. */
  showChildrenWhenOffline?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function StateBoundary({
  status,
  children,
  loadingContent,
  loadingLines = 3,
  emptyTitle = 'Sin datos',
  emptyDescription,
  emptyIcon,
  emptyActionLabel,
  onEmptyAction,
  emptyContent,
  errorTitle = 'Ocurrió un error',
  errorDescription,
  retryLabel = 'Reintentar',
  onRetry,
  errorContent,
  offlineMessage,
  offlineActionLabel,
  offlineContent,
  showChildrenWhenOffline = true,
  style,
  testID,
}: StateBoundaryProps) {
  const styles = useThemedStyles((theme) => ({
    container: {
      gap: theme.spacing.md,
    },
    loadingStack: {
      gap: theme.spacing.sm,
      paddingVertical: theme.spacing.sm,
    },
  }));

  if (status === 'loading') {
    return (
      <View
        testID={testID ? `${testID}-loading` : undefined}
        accessibilityState={{ busy: true }}
        style={[styles.loadingStack, style]}
      >
        {loadingContent ?? (
          <>
            <Skeleton variant="rect" height={88} />
            <Skeleton variant="text" lines={loadingLines} />
          </>
        )}
      </View>
    );
  }

  if (status === 'empty') {
    return (
      <View testID={testID ? `${testID}-empty` : undefined} style={[styles.container, style]}>
        {emptyContent ?? (
          <EmptyState
            icon={emptyIcon}
            title={emptyTitle}
            description={emptyDescription}
            actionLabel={emptyActionLabel}
            onActionPress={onEmptyAction}
          />
        )}
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View testID={testID ? `${testID}-error` : undefined} style={[styles.container, style]}>
        {errorContent ?? (
          <Alert
            tone="error"
            title={errorTitle}
            description={errorDescription}
            actionLabel={onRetry ? retryLabel : undefined}
            onActionPress={onRetry}
          />
        )}
      </View>
    );
  }

  if (status === 'offline') {
    return (
      <View testID={testID ? `${testID}-offline` : undefined} style={[styles.container, style]}>
        {offlineContent ?? (
          <OfflineBanner
            visible
            message={offlineMessage}
            actionLabel={offlineActionLabel ?? retryLabel}
            onRetry={onRetry}
          />
        )}
        {showChildrenWhenOffline ? children : null}
      </View>
    );
  }

  return (
    <View testID={testID} style={style}>
      {children}
    </View>
  );
}
