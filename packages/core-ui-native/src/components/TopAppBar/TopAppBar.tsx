import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export interface TopAppBarProps {
  /** Primary bar title. */
  title: string;
  /** Optional subtitle below the title. */
  subtitle?: string;
  /** Title alignment. Defaults to `'left'`. */
  align?: 'left' | 'center';
  /** Optional leading action slot (e.g. back button). */
  leftAction?: ReactNode;
  /** Optional trailing action slot(s). */
  rightActions?: ReactNode;
  /** Adds subtle bottom border and surface elevation. Defaults to `false`. */
  elevated?: boolean;
  /** Applies top safe-area inset padding. Defaults to `false`. */
  safeAreaTop?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function TopAppBar({
  title,
  subtitle,
  align = 'left',
  leftAction,
  rightActions,
  elevated = false,
  safeAreaTop = false,
  style,
  testID,
}: TopAppBarProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      testID={testID}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.base100,
          borderBottomColor: theme.colors.base300,
          borderBottomWidth: elevated ? StyleSheet.hairlineWidth : 0,
          paddingTop: safeAreaTop ? insets.top : 0,
          paddingHorizontal: theme.spacing.md,
          gap: theme.spacing.sm,
        },
        style,
      ]}
    >
      <View style={styles.row}>
        {leftAction ? (
          <View style={[styles.sideSlot, { minWidth: theme.metrics.minTouchTarget }]}>
            {leftAction}
          </View>
        ) : null}

        <View
          style={[
            styles.titleContainer,
            align === 'center' ? styles.titleCenter : styles.titleLeft,
          ]}
        >
          <Typography variant="h4" color="baseContent" accessibilityRole="header" numberOfLines={1}>
            {title}
          </Typography>
          {subtitle ? (
            <Typography
              variant="caption"
              color="baseContent"
              numberOfLines={1}
              style={styles.subtitle}
            >
              {subtitle}
            </Typography>
          ) : null}
        </View>

        {rightActions ? <View style={styles.rightSlot}>{rightActions}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  row: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sideSlot: {
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  rightSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
  },
  titleContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  titleLeft: {
    alignItems: 'flex-start',
  },
  titleCenter: {
    alignItems: 'center',
  },
  subtitle: {
    opacity: 0.75,
  },
});
