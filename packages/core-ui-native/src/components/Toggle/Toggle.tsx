import React, { useState } from 'react';
import {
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

export type ToggleVariant = 'outline' | 'filled';
export type ToggleSize = 'sm' | 'md' | 'lg';

export interface ToggleProps extends Omit<PressableProps, 'children' | 'style'> {
  /** Controlled pressed state. */
  pressed?: boolean;
  /** Initial pressed state for uncontrolled usage. */
  defaultPressed?: boolean;
  /** Callback invoked when pressed state changes. */
  onPressedChange?: (pressed: boolean) => void;
  /** Visual variant. Defaults to `'outline'`. */
  variant?: ToggleVariant;
  /** Size preset. Defaults to `'md'`. */
  size?: ToggleSize;
  /** Disables interaction. */
  disabled?: boolean;
  /** Optional icon slot. */
  icon?: React.ReactNode;
  /** Optional label or content. */
  children?: React.ReactNode;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
}

const SIZE_CONFIG: Record<ToggleSize, { minHeight: number; paddingHorizontal: number }> = {
  sm: { minHeight: 36, paddingHorizontal: 10 },
  md: { minHeight: 44, paddingHorizontal: 14 },
  lg: { minHeight: 52, paddingHorizontal: 18 },
};

export function Toggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  variant = 'outline',
  size = 'md',
  disabled = false,
  icon,
  children,
  style,
  accessibilityRole = 'button',
  accessibilityState,
  hitSlop,
  onPress,
  ...rest
}: ToggleProps) {
  const { theme } = useTheme();
  const [internalPressed, setInternalPressed] = useState(defaultPressed);
  const isControlled = pressed !== undefined;
  const isPressed = isControlled ? pressed : internalPressed;
  const sizeSpec = SIZE_CONFIG[size];
  const minTouchHitSlop =
    hitSlop ??
    getMinTouchHitSlop(sizeSpec.minHeight, sizeSpec.minHeight, theme.metrics.minTouchTarget);

  const handlePress: NonNullable<PressableProps['onPress']> = (event) => {
    if (disabled) {
      return;
    }
    const next = !isPressed;
    if (!isControlled) {
      setInternalPressed(next);
    }
    onPressedChange?.(next);
    onPress?.(event);
  };

  const bg = isPressed
    ? theme.colors.primary
    : variant === 'filled'
      ? theme.colors.base200
      : 'transparent';
  const border = isPressed ? theme.colors.primary : theme.colors.base300;
  const textColor: keyof CoreUIColors = isPressed ? 'primaryContent' : 'baseContent';

  return (
    <Pressable
      disabled={disabled}
      onPress={handlePress}
      hitSlop={minTouchHitSlop}
      accessibilityRole={accessibilityRole}
      accessibilityState={{
        ...accessibilityState,
        selected: isPressed,
        disabled,
      }}
      style={({ pressed: pressing }) => [
        styles.base,
        {
          minHeight: sizeSpec.minHeight,
          minWidth: sizeSpec.minHeight,
          paddingHorizontal: sizeSpec.paddingHorizontal,
          borderRadius: theme.radii.btn,
          backgroundColor: bg,
          borderColor: border,
          gap: theme.spacing.xs,
        },
        pressing && !disabled && styles.pressing,
        disabled && styles.disabled,
        style,
      ]}
      {...rest}
    >
      {icon ? <View style={styles.iconSlot}>{icon}</View> : null}
      {typeof children === 'string' || typeof children === 'number' ? (
        <Typography variant="label" color={textColor} numberOfLines={1}>
          {children}
        </Typography>
      ) : (
        children
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
  },
  pressing: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
