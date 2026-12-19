import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';
import { Typography } from '../Typography';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export type NotificationBannerTone =
  'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'error';

export interface NotificationBannerAction {
  /** Action button label. */
  label: string;
  /** Called when the action button is pressed. */
  onPress: () => void;
}

export interface NotificationBannerProps {
  /** Controls banner visibility. Defaults to `true`. */
  visible?: boolean;
  /** Primary notification title. */
  title: string;
  /** Optional supporting message. */
  description?: string;
  /** Semantic color tone. Defaults to `'info'`. */
  tone?: NotificationBannerTone;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Optional inline action button. */
  action?: NotificationBannerAction;
  /** Shows a dismiss button when `true`. Defaults to `true`. */
  dismissible?: boolean;
  /** Called when the dismiss button is pressed. */
  onDismiss?: () => void;
  /** Accessibility label for the dismiss button. Defaults to `'Descartar notificación'`. */
  dismissLabel?: string;
  /** Adds top safe-area inset padding for full-bleed top banners. Defaults to `false`. */
  safeAreaTop?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

const DISMISS_SIZE = 28;

export function NotificationBanner({
  visible = true,
  title,
  description,
  tone = 'info',
  icon,
  action,
  dismissible = true,
  onDismiss,
  dismissLabel = 'Descartar notificación',
  safeAreaTop = false,
  style,
  testID,
}: NotificationBannerProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  if (!visible) {
    return null;
  }

  const contentKey: keyof CoreUIColors = `${tone}Content`;
  const dismissHitSlop = getMinTouchHitSlop(
    DISMISS_SIZE,
    DISMISS_SIZE,
    theme.metrics.minTouchTarget,
  );
  const actionHitSlop = getMinTouchHitSlop(72, 28, theme.metrics.minTouchTarget);

  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[
        styles.container,
        {
          backgroundColor: theme.colors[tone],
          borderRadius: safeAreaTop ? 0 : theme.radii.btn,
          paddingTop: (safeAreaTop ? insets.top : 0) + theme.spacing.sm,
          paddingBottom: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
          gap: theme.spacing.sm,
        },
        style,
      ]}
    >
      {icon ? <View style={styles.iconSlot}>{icon}</View> : null}

      <View style={styles.textColumn}>
        <Typography variant="label" weight="bold" color={contentKey}>
          {title}
        </Typography>
        {description ? (
          <Typography variant="bodySm" color={contentKey}>
            {description}
          </Typography>
        ) : null}
      </View>

      {action ? (
        <Pressable
          testID={testID ? `${testID}-action` : undefined}
          onPress={action.onPress}
          hitSlop={actionHitSlop}
          accessibilityRole="button"
          accessibilityLabel={action.label}
          style={({ pressed }) => [
            styles.actionButton,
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
            {action.label}
          </Typography>
        </Pressable>
      ) : null}

      {dismissible && onDismiss ? (
        <Pressable
          testID={testID ? `${testID}-dismiss` : undefined}
          onPress={onDismiss}
          hitSlop={dismissHitSlop}
          accessibilityRole="button"
          accessibilityLabel={dismissLabel}
          style={({ pressed }) => [styles.dismissButton, pressed && styles.pressed]}
        >
          <Typography variant="body" weight="bold" color={contentKey}>
            ×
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
    width: '100%',
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  textColumn: {
    flex: 1,
    gap: 2,
  },
  actionButton: {
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dismissButton: {
    width: DISMISS_SIZE,
    height: DISMISS_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
});
