import React from 'react';
import { Text, type TextProps, type TextStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors, TypographyVariant } from '../../tokens/theme';

export type TypographyWeight = 'regular' | 'medium' | 'bold';

export interface TypographyProps extends TextProps {
  /** Visual and semantic typography variant. Defaults to `'body'`. */
  variant?: TypographyVariant;
  /** Semantic color token from `theme.colors`. Defaults to `'baseContent'`. */
  color?: keyof CoreUIColors;
  /** Text alignment. */
  align?: TextStyle['textAlign'];
  /** Optional font weight override mapped to Ubuntu font family. */
  weight?: TypographyWeight;
  /** Uses tabular-nums font variant for aligned numeric values. */
  tabularNums?: boolean;
}

const HEADING_VARIANTS = new Set<TypographyVariant>(['display', 'h1', 'h2', 'h3', 'h4']);

const WEIGHT_TO_FAMILY: Record<'400' | '500' | '700', TypographyWeight> = {
  '400': 'regular',
  '500': 'medium',
  '700': 'bold',
};

export function Typography({
  variant = 'body',
  color = 'baseContent',
  align,
  weight,
  tabularNums = false,
  allowFontScaling = true,
  accessibilityRole,
  style,
  children,
  ...rest
}: TypographyProps) {
  const { theme } = useTheme();
  const token = theme.typography.scale[variant];
  const resolvedWeight = weight ?? WEIGHT_TO_FAMILY[token.fontWeight];
  const fontFamily = theme.typography.fontFamily[resolvedWeight];
  const resolvedRole = accessibilityRole ?? (HEADING_VARIANTS.has(variant) ? 'header' : undefined);

  return (
    <Text
      allowFontScaling={allowFontScaling}
      accessibilityRole={resolvedRole}
      style={[
        {
          fontFamily,
          fontSize: token.fontSize,
          lineHeight: token.lineHeight,
          letterSpacing: token.letterSpacing,
          textTransform: token.textTransform,
          color: theme.colors[color],
          textAlign: align,
          fontVariant: tabularNums ? ['tabular-nums'] : undefined,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}
