import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';
import { Typography } from '../Typography';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export type ToastTone = 'neutral' | 'info' | 'success' | 'warning' | 'error';

export interface ToastProps {
  /** Primary notification title. */
  title: string;
  /** Optional supporting description. */
  description?: string;
  /** Semantic tone. Defaults to `'neutral'`. */
  tone?: ToastTone;
  /** Optional action button label. */
  actionLabel?: string;
  /** Callback invoked when the action button is pressed. */
  onActionPress?: () => void;
  /** Optional dismiss handler; renders a close button when provided. */
  onDismiss?: () => void;
  /** Accessibility label for the dismiss button. Defaults to `'Cerrar notificación'`. */
  dismissLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function Toast({
  title,
  description,
  tone = 'neutral',
  actionLabel,
  onActionPress,
  onDismiss,
  dismissLabel = 'Cerrar notificación',
  style,
  testID,
}: ToastProps) {
  const { theme } = useTheme();
  const contentKey: keyof CoreUIColors = `${tone}Content`;
  const dismissHitSlop = getMinTouchHitSlop(24, 24, theme.metrics.minTouchTarget);

  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      accessibilityLiveRegion={tone === 'error' ? 'assertive' : 'polite'}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors[tone],
          borderRadius: theme.radii.box,
          padding: theme.spacing.md,
          gap: theme.spacing.sm,
        },
        style,
      ]}
    >
      <View style={styles.body}>
        <Typography variant="label" weight="bold" color={contentKey}>
          {title}
        </Typography>
        {description ? (
          <Typography variant="bodySm" color={contentKey}>
            {description}
          </Typography>
        ) : null}
      </View>

      {actionLabel && onActionPress ? (
        <Pressable
          onPress={onActionPress}
          hitSlop={getMinTouchHitSlop(64, 24, theme.metrics.minTouchTarget)}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          style={styles.actionButton}
        >
          <Typography variant="label" weight="bold" color={contentKey}>
            {actionLabel}
          </Typography>
        </Pressable>
      ) : null}

      {onDismiss ? (
        <Pressable
          onPress={onDismiss}
          hitSlop={dismissHitSlop}
          accessibilityRole="button"
          accessibilityLabel={dismissLabel}
          style={styles.dismissButton}
        >
          <Typography variant="label" weight="bold" color={contentKey}>
            ✕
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
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 4,
  },
  body: {
    flex: 1,
    gap: 2,
  },
  actionButton: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  dismissButton: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
