import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors, SpacingToken } from '../../tokens/theme';

export interface StackProps extends ViewProps {
  children?: ReactNode;
  gap?: SpacingToken;
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
  padding?: SpacingToken;
  paddingHorizontal?: SpacingToken;
  paddingVertical?: SpacingToken;
  flex?: number;
  style?: StyleProp<ViewStyle>;
}

export function Stack({
  children,
  gap = 'none',
  align,
  justify,
  padding,
  paddingHorizontal,
  paddingVertical,
  flex,
  style,
  ...rest
}: StackProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        {
          flexDirection: 'column',
          gap: theme.spacing[gap],
          alignItems: align,
          justifyContent: justify,
          padding: padding ? theme.spacing[padding] : undefined,
          paddingHorizontal: paddingHorizontal ? theme.spacing[paddingHorizontal] : undefined,
          paddingVertical: paddingVertical ? theme.spacing[paddingVertical] : undefined,
          flex,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

export interface RowProps extends ViewProps {
  children?: ReactNode;
  gap?: SpacingToken;
  wrap?: boolean;
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
  padding?: SpacingToken;
  flex?: number;
  style?: StyleProp<ViewStyle>;
}

export function Row({
  children,
  gap = 'none',
  wrap = false,
  align = 'center',
  justify,
  padding,
  flex,
  style,
  ...rest
}: RowProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          flexWrap: wrap ? 'wrap' : 'nowrap',
          gap: theme.spacing[gap],
          alignItems: align,
          justifyContent: justify,
          padding: padding ? theme.spacing[padding] : undefined,
          flex,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

export interface SpacerProps {
  /** Fixed spacing token. When omitted, expands with `flex`. */
  size?: SpacingToken;
  /** Flex grow factor when `size` is omitted. Defaults to `1`. */
  flex?: number;
}

export function Spacer({ size, flex = 1 }: SpacerProps) {
  const { theme } = useTheme();
  const dimension = size ? theme.spacing[size] : undefined;

  return (
    <View
      importantForAccessibility="no"
      accessibilityElementsHidden
      style={dimension !== undefined ? { width: dimension, height: dimension } : { flex }}
    />
  );
}

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  thickness?: number;
  color?: keyof CoreUIColors;
  style?: StyleProp<ViewStyle>;
}

export function Divider({
  orientation = 'horizontal',
  thickness = StyleSheet.hairlineWidth,
  color = 'base300',
  style,
}: DividerProps) {
  const { theme } = useTheme();
  const resolvedColor = theme.colors[color];

  return (
    <View
      importantForAccessibility="no"
      accessibilityElementsHidden
      style={[
        orientation === 'horizontal'
          ? { height: thickness, width: '100%', backgroundColor: resolvedColor }
          : { width: thickness, height: '100%', backgroundColor: resolvedColor },
        style,
      ]}
    />
  );
}
