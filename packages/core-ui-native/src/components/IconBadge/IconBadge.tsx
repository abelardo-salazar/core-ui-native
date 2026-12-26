import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';
import { getAccessibleContrastColor } from '../../utils/contrast';
import { Typography } from '../Typography';

export type IconBadgeTone =
  'primary' | 'secondary' | 'accent' | 'neutral' | 'info' | 'success' | 'warning' | 'error';

export type IconBadgeVariant = 'soft' | 'solid';
export type IconBadgeSize = 'sm' | 'md' | 'lg';
export type IconBadgeShape = 'rounded' | 'circle';

export interface IconBadgeProps {
  /** Icon node or render function receiving resolved AA-contrasting color and size. */
  icon?: ReactNode | ((props: { color: string; size: number }) => ReactNode);
  /** Alternative content slot when `icon` is omitted. */
  children?: ReactNode;
  /** Visual style preset. Defaults to `'soft'`. */
  variant?: IconBadgeVariant;
  /** Shorthand to render a solid background (`true` -> solid, `false` -> soft). */
  solid?: boolean;
  /** Optional custom color (hex or rgb). In solid mode, computes an accessible WCAG AA icon color automatically. */
  color?: string;
  /** Size preset. Defaults to `'md'`. */
  size?: IconBadgeSize;
  /** Semantic color tone. Defaults to `'primary'`. */
  tone?: IconBadgeTone;
  /** Container corner shape. Defaults to `'rounded'`. */
  shape?: IconBadgeShape;
  /** Optional accessibility label when the icon conveys meaning. */
  accessibilityLabel?: string;
  /** Optional container style override. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

const SIZE_MAP: Record<IconBadgeSize, { container: number; icon: number }> = {
  sm: { container: 32, icon: 16 },
  md: { container: 40, icon: 20 },
  lg: { container: 48, icon: 24 },
};

export function IconBadge({
  icon,
  children,
  variant = 'soft',
  solid,
  color,
  size = 'md',
  tone = 'primary',
  shape = 'rounded',
  accessibilityLabel,
  style,
  testID,
}: IconBadgeProps) {
  const { theme } = useTheme();
  const dimensions = SIZE_MAP[size];
  const isSolid = solid ?? variant === 'solid';
  const contentKey: keyof CoreUIColors = `${tone}Content`;

  const backgroundColor = color
    ? isSolid
      ? color
      : theme.colors.base200
    : isSolid
      ? theme.colors[tone]
      : theme.colors.base200;
  const borderColor = isSolid
    ? 'transparent'
    : color
      ? color
      : tone === 'neutral'
        ? theme.colors.base300
        : theme.colors[tone];

  const iconColor = color
    ? isSolid
      ? getAccessibleContrastColor(color)
      : color
    : isSolid
      ? theme.colors[contentKey]
      : tone === 'neutral'
        ? theme.colors.baseContent
        : tone === 'error'
          ? theme.colors.errorFocus
          : theme.colors[tone];

  const borderRadius =
    shape === 'circle' ? theme.radii.pill : size === 'lg' ? theme.radii.md : theme.radii.btn;

  const content =
    typeof icon === 'function' ? (
      icon({ color: iconColor, size: dimensions.icon })
    ) : typeof icon === 'string' ? (
      <Typography
        variant="label"
        weight="bold"
        accessibilityElementsHidden
        importantForAccessibility="no"
        style={{ color: iconColor, fontSize: dimensions.icon, lineHeight: dimensions.icon + 2 }}
      >
        {icon}
      </Typography>
    ) : (
      (icon ?? children)
    );

  return (
    <View
      testID={testID}
      accessible={Boolean(accessibilityLabel)}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.container,
        {
          width: dimensions.container,
          height: dimensions.container,
          borderRadius,
          backgroundColor,
          borderWidth: isSolid ? 0 : 1,
          borderColor,
        },
        style,
      ]}
    >
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
