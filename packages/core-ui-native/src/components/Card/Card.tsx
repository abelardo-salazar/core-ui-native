import React, { type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type AccessibilityRole,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIRadii, SpacingToken } from '../../tokens/theme';

export type CardVariant = 'outlined' | 'filled' | 'elevated';

export interface CardProps {
  /** Card content. */
  children?: ReactNode;
  /** Visual surface variant. Defaults to `'outlined'`. */
  variant?: CardVariant;
  /** Inner padding token. Defaults to `'lg'`. */
  padding?: SpacingToken;
  /** Border radius token. Defaults to `'box'`. */
  radius?: keyof CoreUIRadii;
  /** Optional press handler; turns the card into an accessible button. */
  onPress?: () => void;
  /** Disables interaction when `onPress` is provided. */
  disabled?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Accessibility label for interactive cards. */
  accessibilityLabel?: string;
  /** Accessibility hint for interactive cards. */
  accessibilityHint?: string;
  /** Accessibility role override. Defaults to `'button'` when `onPress` is set. */
  accessibilityRole?: AccessibilityRole;
  /** Test identifier. */
  testID?: string;
}

export function Card({
  children,
  variant = 'outlined',
  padding = 'lg',
  radius = 'box',
  onPress,
  disabled = false,
  style,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole,
  testID,
}: CardProps) {
  const { theme, isDark } = useTheme();

  const surfaceStyle: ViewStyle = {
    backgroundColor: variant === 'elevated' ? theme.colors.base100 : theme.colors.base200,
    borderRadius: theme.radii[radius],
    padding: theme.spacing[padding],
    borderWidth:
      variant === 'outlined' || (variant === 'elevated' && isDark) ? StyleSheet.hairlineWidth : 0,
    borderColor: theme.colors.base300,
    ...(variant === 'elevated'
      ? {
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: isDark ? 0.25 : 0.08,
          shadowRadius: 8,
          elevation: 2,
        }
      : null),
  };

  if (onPress) {
    return (
      <Pressable
        testID={testID}
        disabled={disabled}
        onPress={disabled ? undefined : onPress}
        accessibilityRole={accessibilityRole ?? 'button'}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled: Boolean(disabled) }}
        style={({ pressed }) => [
          surfaceStyle,
          { minHeight: theme.metrics.minTouchTarget },
          pressed && !disabled && styles.pressed,
          disabled && styles.disabled,
          style,
        ]}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityRole}
      style={[surfaceStyle, style]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.5,
  },
});
