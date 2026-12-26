import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';
import { Typography } from '../Typography';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export type ButtonVariant =
  'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'destructive';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  /** Button label or custom content. */
  children: React.ReactNode;
  /** Visual style variant. Defaults to `'primary'`. */
  variant?: ButtonVariant;
  /** Size preset. Defaults to `'md'`. */
  size?: ButtonSize;
  /** Shows a loading indicator and disables interaction. */
  loading?: boolean;
  /** Disables interaction and applies disabled styling. */
  disabled?: boolean;
  /** Expands button to fill its container width. */
  fullWidth?: boolean;
  /** Optional icon rendered before the label. */
  leftIcon?: React.ReactNode;
  /** Optional icon rendered after the label. */
  rightIcon?: React.ReactNode;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
}

const SIZE_CONFIG: Record<
  ButtonSize,
  { minHeight: number; paddingHorizontal: number; textVariant: 'bodySm' | 'label' | 'body' }
> = {
  sm: { minHeight: 36, paddingHorizontal: 12, textVariant: 'bodySm' },
  md: { minHeight: 44, paddingHorizontal: 16, textVariant: 'label' },
  lg: { minHeight: 52, paddingHorizontal: 20, textVariant: 'body' },
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  accessibilityRole = 'button',
  accessibilityState,
  hitSlop,
  onPress,
  ...rest
}: ButtonProps) {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;
  const sizeSpec = SIZE_CONFIG[size];
  const minTouchHitSlop =
    hitSlop ??
    getMinTouchHitSlop(sizeSpec.minHeight, sizeSpec.minHeight, theme.metrics.minTouchTarget);

  const variantPalette: Record<
    ButtonVariant,
    {
      bg: string;
      pressedBg: string;
      border: string;
      textColor: keyof CoreUIColors;
    }
  > = {
    primary: {
      bg: theme.colors.primary,
      pressedBg: theme.colors.primaryFocus,
      border: theme.colors.primary,
      textColor: 'primaryContent',
    },
    secondary: {
      bg: theme.colors.secondary,
      pressedBg: theme.colors.secondaryFocus,
      border: theme.colors.secondary,
      textColor: 'secondaryContent',
    },
    accent: {
      bg: theme.colors.accent,
      pressedBg: theme.colors.accentFocus,
      border: theme.colors.accent,
      textColor: 'accentContent',
    },
    outline: {
      bg: 'transparent',
      pressedBg: theme.colors.base200,
      border: theme.colors.base300,
      textColor: 'baseContent',
    },
    ghost: {
      bg: 'transparent',
      pressedBg: theme.colors.base200,
      border: 'transparent',
      textColor: 'baseContent',
    },
    destructive: {
      bg: theme.colors.errorFocus,
      pressedBg: theme.colors.error,
      border: theme.colors.errorFocus,
      textColor: 'errorFocusContent',
    },
  };

  const current = variantPalette[variant];

  return (
    <Pressable
      disabled={isDisabled}
      onPress={isDisabled ? undefined : onPress}
      hitSlop={minTouchHitSlop}
      accessibilityRole={accessibilityRole}
      accessibilityState={{
        ...accessibilityState,
        disabled: isDisabled,
        busy: loading,
      }}
      style={({ pressed }) => [
        styles.base,
        {
          minHeight: sizeSpec.minHeight,
          paddingHorizontal: sizeSpec.paddingHorizontal,
          borderRadius: theme.radii.btn,
          backgroundColor: pressed && !isDisabled ? current.pressedBg : current.bg,
          borderColor: current.border,
          borderWidth: variant === 'outline' ? 1 : 0,
          gap: theme.spacing.xs,
        },
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={theme.colors[current.textColor]}
          accessibilityElementsHidden
          importantForAccessibility="no"
        />
      ) : leftIcon ? (
        <View
          style={styles.iconSlot}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {leftIcon}
        </View>
      ) : null}

      {typeof children === 'string' || typeof children === 'number' ? (
        <Typography
          variant={sizeSpec.textVariant}
          weight="medium"
          color={current.textColor}
          numberOfLines={1}
        >
          {children}
        </Typography>
      ) : (
        children
      )}

      {!loading && rightIcon ? (
        <View
          style={styles.iconSlot}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {rightIcon}
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  fullWidth: {
    width: '100%',
    alignSelf: 'stretch',
  },
  disabled: {
    opacity: 0.5,
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
