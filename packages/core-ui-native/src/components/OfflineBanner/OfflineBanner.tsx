import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';
import { Typography } from '../Typography';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export type OfflineBannerTone = 'warning' | 'error' | 'neutral';

export interface OfflineBannerProps {
  /** Controls banner visibility. Defaults to `true`. */
  visible?: boolean;
  /** Offline status message. */
  message?: string;
  /** Retry button label. Defaults to `'Reintentar'`. */
  actionLabel?: string;
  /** Optional retry callback. */
  onRetry?: () => void;
  /** Visual tone. Defaults to `'warning'`. */
  tone?: OfflineBannerTone;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function OfflineBanner({
  visible = true,
  message = 'Sin conexión a internet. Algunas funciones pueden no estar disponibles.',
  actionLabel = 'Reintentar',
  onRetry,
  tone = 'warning',
  style,
  testID,
}: OfflineBannerProps) {
  const { theme } = useTheme();

  if (!visible) {
    return null;
  }

  const contentKey: keyof CoreUIColors = `${tone}Content`;
  const retryHitSlop = getMinTouchHitSlop(72, 28, theme.metrics.minTouchTarget);

  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      style={[
        styles.container,
        {
          backgroundColor: theme.colors[tone],
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
          borderRadius: theme.radii.btn,
          gap: theme.spacing.sm,
        },
        style,
      ]}
    >
      <Typography variant="bodySm" weight="medium" color={contentKey} style={styles.message}>
        {message}
      </Typography>

      {onRetry ? (
        <Pressable
          onPress={onRetry}
          hitSlop={retryHitSlop}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          style={({ pressed }) => [
            styles.retryButton,
            {
              borderColor: theme.colors[contentKey],
              borderRadius: theme.radii.btn,
              paddingHorizontal: theme.spacing.sm,
              paddingVertical: 4,
            },
            pressed && styles.pressed,
          ]}
        >
          <Typography variant="caption" weight="bold" color={contentKey}>
            {actionLabel}
          </Typography>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  message: {
    flex: 1,
  },
  retryButton: {
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
});
