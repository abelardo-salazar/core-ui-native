import React, { type ReactNode } from 'react';
import { ScrollView, type ScrollViewProps, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { SpacingToken } from '../../tokens/theme';

export interface ScrollRowProps extends Omit<ScrollViewProps, 'horizontal'> {
  /** Horizontal row items. */
  children?: ReactNode;
  /** Gap between items using spacing tokens. Defaults to `'md'`. */
  gap?: SpacingToken;
  /** Horizontal padding token inside the scroll container. Defaults to `'none'`. */
  paddingHorizontal?: SpacingToken;
  /** Optional style for the outer ScrollView. */
  style?: StyleProp<ViewStyle>;
  /** Optional style for the inner content container. */
  contentContainerStyle?: StyleProp<ViewStyle>;
}

export function ScrollRow({
  children,
  gap = 'md',
  paddingHorizontal = 'none',
  showsHorizontalScrollIndicator = false,
  style,
  contentContainerStyle,
  ...rest
}: ScrollRowProps) {
  const { theme } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
      style={style}
      contentContainerStyle={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing[gap],
          paddingHorizontal: theme.spacing[paddingHorizontal],
        },
        contentContainerStyle,
      ]}
      {...rest}
    >
      {children}
    </ScrollView>
  );
}
