import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';
import { Typography } from '../Typography';

export type BadgeTone =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'neutral'
  | 'info'
  | 'success'
  | 'warning'
  | 'error';

export type BadgeVariant = 'solid' | 'outline';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  /** Text label displayed inside the badge. */
  label?: string;
  /** Custom content (used when `label` and `count` are omitted). */
  children?: ReactNode;
  /** Numeric counter. When greater than `max`, displays `${max}+`. */
  count?: number;
  /** Maximum count before truncating with `+`. Defaults to `99`. */
  max?: number;
  /** Renders a compact status dot instead of text. */
  dot?: boolean;
  /** Semantic color tone. Defaults to `'primary'`. */
  tone?: BadgeTone;
  /** Visual variant. Defaults to `'solid'`. */
  variant?: BadgeVariant;
  /** Size preset. Defaults to `'md'`. */
  size?: BadgeSize;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Accessibility label override. */
  accessibilityLabel?: string;
  /** Test identifier. */
  testID?: string;
}

export function Badge({
  label,
  children,
  count,
  max = 99,
  dot = false,
  tone = 'primary',
  variant = 'solid',
  size = 'md',
  style,
  accessibilityLabel,
  testID,
}: BadgeProps) {
  const { theme } = useTheme();
  const contentKey: keyof CoreUIColors = `${tone}Content`;

  if (dot) {
    const dotSize = size === 'sm' ? 8 : 10;
    return (
      <View
        testID={testID}
        accessibilityLabel={accessibilityLabel ?? 'Indicador'}
        style={[
          {
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: theme.colors[tone],
          },
          style,
        ]}
      />
    );
  }

  const displayCount =
    count !== undefined ? (count > max ? `${max}+` : String(count)) : undefined;
  const resolvedText = label ?? displayCount;
  const isSolid = variant === 'solid';

  return (
    <View
      testID={testID}
      accessibilityLabel={accessibilityLabel ?? resolvedText}
      style={[
        styles.base,
        {
          borderRadius: theme.radii.pill,
          paddingHorizontal: size === 'sm' ? theme.spacing.xs : theme.spacing.sm,
          minHeight: size === 'sm' ? 18 : 22,
          backgroundColor: isSolid ? theme.colors[tone] : 'transparent',
          borderWidth: isSolid ? 0 : 1,
          borderColor: theme.colors[tone],
        },
        style,
      ]}
    >
      {resolvedText !== undefined ? (
        <Typography
          variant="caption"
          weight="medium"
          style={{
            color: isSolid ? theme.colors[contentKey] : theme.colors.baseContent,
            fontSize: size === 'sm' ? 11 : 12,
            lineHeight: size === 'sm' ? 14 : 16,
          }}
        >
          {resolvedText}
        </Typography>
      ) : (
        children
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
});
