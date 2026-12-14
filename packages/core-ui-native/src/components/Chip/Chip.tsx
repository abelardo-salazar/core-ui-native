import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';
import { Typography } from '../Typography';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export type ChipVariant = 'neutral' | 'primary' | 'secondary' | 'accent' | 'outline';

export interface ChipProps {
  /** Visible chip text. */
  label: string;
  /** Visual variant. Defaults to `'neutral'`. */
  variant?: ChipVariant;
  /** Selected state for filter/choice chips. */
  selected?: boolean;
  /** Disables press and dismiss interactions. */
  disabled?: boolean;
  /** Optional leading icon. */
  leftIcon?: React.ReactNode;
  /** Press handler for interactive chips. */
  onPress?: () => void;
  /** Dismiss handler; renders a close button when provided. */
  onDismiss?: () => void;
  /** Accessible label prefix for the dismiss button. Defaults to `'Eliminar'`. */
  dismissLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

const CHIP_HEIGHT = 36;
const DISMISS_SIZE = 24;

export function Chip({
  label,
  variant = 'neutral',
  selected = false,
  disabled = false,
  leftIcon,
  onPress,
  onDismiss,
  dismissLabel = 'Eliminar',
  style,
  testID,
}: ChipProps) {
  const { theme } = useTheme();
  const chipHitSlop = getMinTouchHitSlop(CHIP_HEIGHT, CHIP_HEIGHT, theme.metrics.minTouchTarget);
  const dismissHitSlop = getMinTouchHitSlop(
    DISMISS_SIZE,
    DISMISS_SIZE,
    theme.metrics.minTouchTarget,
  );

  const resolveColors = (): {
    bg: string;
    border: string;
    textColor: keyof CoreUIColors;
  } => {
    if (selected) {
      if (variant === 'secondary') {
        return {
          bg: theme.colors.secondary,
          border: theme.colors.secondary,
          textColor: 'secondaryContent',
        };
      }
      if (variant === 'accent') {
        return {
          bg: theme.colors.accent,
          border: theme.colors.accent,
          textColor: 'accentContent',
        };
      }
      return {
        bg: theme.colors.primary,
        border: theme.colors.primary,
        textColor: 'primaryContent',
      };
    }

    switch (variant) {
      case 'primary':
        return {
          bg: theme.colors.primary,
          border: theme.colors.primary,
          textColor: 'primaryContent',
        };
      case 'secondary':
        return {
          bg: theme.colors.secondary,
          border: theme.colors.secondary,
          textColor: 'secondaryContent',
        };
      case 'accent':
        return {
          bg: theme.colors.accent,
          border: theme.colors.accent,
          textColor: 'accentContent',
        };
      case 'outline':
        return {
          bg: 'transparent',
          border: theme.colors.base300,
          textColor: 'baseContent',
        };
      case 'neutral':
      default:
        return {
          bg: theme.colors.base200,
          border: theme.colors.base300,
          textColor: 'baseContent',
        };
    }
  };

  const colors = resolveColors();

  const mainContent = (
    <>
      {leftIcon ? <View style={styles.iconSlot}>{leftIcon}</View> : null}
      <Typography variant="bodySm" weight="medium" color={colors.textColor} numberOfLines={1}>
        {label}
      </Typography>
    </>
  );

  const dismissElement = onDismiss ? (
    <Pressable
      onPress={onDismiss}
      disabled={disabled}
      hitSlop={dismissHitSlop}
      accessibilityRole="button"
      accessibilityLabel={`${dismissLabel} ${label}`}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.dismissButton,
        pressed && !disabled && styles.dismissPressed,
      ]}
    >
      <Typography variant="caption" weight="bold" color={colors.textColor}>
        ×
      </Typography>
    </Pressable>
  ) : null;

  const containerStyle = [
    styles.base,
    {
      minHeight: CHIP_HEIGHT,
      borderRadius: theme.radii.pill,
      backgroundColor: colors.bg,
      borderColor: colors.border,
      paddingHorizontal: theme.spacing.md,
      gap: theme.spacing.xs,
    },
    disabled && styles.disabled,
    style,
  ];

  if (onPress && onDismiss) {
    // Render sibling Pressables inside a View to avoid nested <button> elements on Web.
    return (
      <View testID={testID} style={containerStyle}>
        <Pressable
          onPress={onPress}
          disabled={disabled}
          hitSlop={chipHitSlop}
          accessibilityRole="button"
          accessibilityState={{ selected, disabled }}
          style={({ pressed }) => [
            styles.mainTrigger,
            { gap: theme.spacing.xs },
            pressed && !disabled && styles.pressed,
          ]}
        >
          {mainContent}
        </Pressable>
        {dismissElement}
      </View>
    );
  }

  if (onPress) {
    return (
      <Pressable
        testID={testID}
        onPress={onPress}
        disabled={disabled}
        hitSlop={chipHitSlop}
        accessibilityRole="button"
        accessibilityState={{ selected, disabled }}
        style={({ pressed }) => [containerStyle, pressed && !disabled && styles.pressed]}
      >
        {mainContent}
      </Pressable>
    );
  }

  return (
    <View testID={testID} style={containerStyle}>
      {mainContent}
      {dismissElement}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
  },
  mainTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  dismissButton: {
    width: DISMISS_SIZE,
    height: DISMISS_SIZE,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -4,
  },
  dismissPressed: {
    opacity: 0.65,
  },
});
