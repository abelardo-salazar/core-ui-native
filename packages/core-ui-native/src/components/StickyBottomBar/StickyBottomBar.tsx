import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';

export interface StickyBottomBarProps {
  /** Bar content (CTAs, timers, active summaries). */
  children: ReactNode;
  /** Applies bottom safe-area inset padding. Defaults to `true`. */
  safeAreaBottom?: boolean;
  /** Extra bottom margin in points (e.g. to sit above a `BottomTabBar`). Defaults to `0`. */
  offsetBottom?: number;
  /** Renders a top hairline border. Defaults to `true`. */
  bordered?: boolean;
  /** Applies subtle elevation shadow. Defaults to `false`. */
  elevated?: boolean;
  /** Semantic background color token. Defaults to `'base100'`. */
  backgroundColor?: keyof CoreUIColors;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function StickyBottomBar({
  children,
  safeAreaBottom = true,
  offsetBottom = 0,
  bordered = true,
  elevated = false,
  backgroundColor = 'base100',
  style,
  testID,
}: StickyBottomBarProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      testID={testID}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors[backgroundColor],
          borderTopWidth: bordered ? StyleSheet.hairlineWidth : 0,
          borderTopColor: theme.colors.base300,
          paddingHorizontal: theme.spacing.lg,
          paddingTop: theme.spacing.sm,
          paddingBottom: (safeAreaBottom ? insets.bottom : 0) + theme.spacing.sm,
          marginBottom: offsetBottom,
        },
        elevated && styles.elevated,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  elevated: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
});
