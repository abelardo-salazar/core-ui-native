import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';
import { Typography } from '../Typography';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export type AlertTone = 'info' | 'success' | 'warning' | 'error';
export type AlertVariant = 'subtle' | 'solid';

export interface AlertProps {
  /** Semantic feedback tone. Defaults to `'info'`. */
  tone?: AlertTone;
  /** Visual style variant. Defaults to `'subtle'`. */
  variant?: AlertVariant;
  /** Optional alert heading. */
  title?: string;
  /** Optional supporting message. */
  description?: string;
  /** Custom body content. */
  children?: ReactNode;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Optional action button label. */
  actionLabel?: string;
  /** Callback invoked when the action button is pressed. */
  onActionPress?: () => void;
  /** Optional dismiss handler; renders a close button when provided. */
  onDismiss?: () => void;
  /** Accessibility label for the dismiss button. Defaults to `'Cerrar alerta'`. */
  dismissLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function Alert({
  tone = 'info',
  variant = 'subtle',
  title,
  description,
  children,
  icon,
  actionLabel,
  onActionPress,
  onDismiss,
  dismissLabel = 'Cerrar alerta',
  style,
  testID,
}: AlertProps) {
  const { theme } = useTheme();
  const isSolid = variant === 'solid';
  const contentKey: keyof CoreUIColors = `${tone}Content`;
  const textColor: keyof CoreUIColors = isSolid ? contentKey : 'baseContent';
  const dismissHitSlop = getMinTouchHitSlop(24, 24, theme.metrics.minTouchTarget);

  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      accessibilityLiveRegion={tone === 'error' ? 'assertive' : 'polite'}
      style={[
        styles.container,
        {
          borderRadius: theme.radii.box,
          padding: theme.spacing.md,
          gap: theme.spacing.sm,
          backgroundColor: isSolid ? theme.colors[tone] : theme.colors.base200,
          borderLeftWidth: isSolid ? 0 : 4,
          borderLeftColor: theme.colors[tone],
        },
        style,
      ]}
    >
      {icon ? <View style={styles.iconSlot}>{icon}</View> : null}

      <View style={styles.body}>
        {title ? (
          <Typography variant="label" weight="bold" color={textColor}>
            {title}
          </Typography>
        ) : null}
        {description ? (
          <Typography variant="bodySm" color={textColor}>
            {description}
          </Typography>
        ) : null}
        {children}

        {actionLabel && onActionPress ? (
          <Pressable
            onPress={onActionPress}
            hitSlop={getMinTouchHitSlop(64, 24, theme.metrics.minTouchTarget)}
            accessibilityRole="button"
            accessibilityLabel={actionLabel}
            style={styles.actionButton}
          >
            <Typography
              variant="label"
              weight="bold"
              color={isSolid ? contentKey : 'primary'}
            >
              {actionLabel}
            </Typography>
          </Pressable>
        ) : null}
      </View>

      {onDismiss ? (
        <Pressable
          onPress={onDismiss}
          hitSlop={dismissHitSlop}
          accessibilityRole="button"
          accessibilityLabel={dismissLabel}
          style={styles.dismissButton}
        >
          <Typography variant="label" weight="bold" color={textColor}>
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
    alignItems: 'flex-start',
  },
  iconSlot: {
    paddingTop: 2,
  },
  body: {
    flex: 1,
    gap: 4,
  },
  actionButton: {
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  dismissButton: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
