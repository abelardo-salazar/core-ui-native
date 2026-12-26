import React, { type ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export type FABSize = 'sm' | 'md' | 'lg';
export type FABTone = 'primary' | 'secondary' | 'accent' | 'neutral';
export type FABPosition = 'bottom-right' | 'bottom-left' | 'bottom-center' | 'inline';

export interface FABProps {
  /** Icon rendered inside the FAB. */
  icon: ReactNode;
  /** Optional label for extended FAB layout. */
  label?: string;
  /** Press handler. */
  onPress?: () => void;
  /** Size preset. Defaults to `'md'`. */
  size?: FABSize;
  /** Semantic color tone. Defaults to `'primary'`. */
  tone?: FABTone;
  /** Placement mode. Defaults to `'inline'`. */
  position?: FABPosition;
  /** Disables interaction. */
  disabled?: boolean;
  /** Shows loading indicator and disables interaction. */
  loading?: boolean;
  /** Accessibility label (required when `label` is omitted). */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

const SIZE_MAP: Record<FABSize, number> = {
  sm: 44,
  md: 56,
  lg: 64,
};

export function FAB({
  icon,
  label,
  onPress,
  size = 'md',
  tone = 'primary',
  position = 'inline',
  disabled = false,
  loading = false,
  accessibilityLabel,
  style,
  testID,
}: FABProps) {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;
  const dimension = Math.max(SIZE_MAP[size], theme.metrics.minTouchTarget);
  const isExtended = Boolean(label);

  const backgroundColor = theme.colors[tone];
  const pressedBackgroundColor =
    tone === 'primary'
      ? theme.colors.primaryFocus
      : tone === 'secondary'
        ? theme.colors.secondaryFocus
        : tone === 'accent'
          ? theme.colors.accentFocus
          : theme.colors.neutralFocus;
  const contentColorKey =
    tone === 'primary'
      ? 'primaryContent'
      : tone === 'secondary'
        ? 'secondaryContent'
        : tone === 'accent'
          ? 'accentContent'
          : 'neutralContent';

  const positionStyle: ViewStyle | undefined =
    position === 'bottom-right'
      ? { position: 'absolute', right: theme.spacing.lg, bottom: theme.spacing.lg }
      : position === 'bottom-left'
        ? { position: 'absolute', left: theme.spacing.lg, bottom: theme.spacing.lg }
        : position === 'bottom-center'
          ? { position: 'absolute', alignSelf: 'center', bottom: theme.spacing.lg }
          : undefined;

  return (
    <Pressable
      testID={testID}
      disabled={isDisabled}
      onPress={isDisabled ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label ?? 'Acción flotante'}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        theme.shadows.md,
        {
          minHeight: dimension,
          minWidth: dimension,
          height: isExtended ? dimension : dimension,
          width: isExtended ? undefined : dimension,
          paddingHorizontal: isExtended ? theme.spacing.lg : 0,
          borderRadius: theme.radii.pill,
          backgroundColor: pressed && !isDisabled ? pressedBackgroundColor : backgroundColor,
          gap: theme.spacing.sm,
        },
        positionStyle,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={theme.colors[contentColorKey]}
          accessibilityElementsHidden
          importantForAccessibility="no"
        />
      ) : (
        <View
          style={styles.iconSlot}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {icon}
        </View>
      )}

      {label ? (
        <Typography variant="label" weight="bold" color={contentColorKey}>
          {label}
        </Typography>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
