import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export type ProgressTone =
  'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
export type ProgressSize = 'sm' | 'md' | 'lg';

export interface ProgressProps {
  /** Current progress value in `[0, max]`. Defaults to `0`. */
  value?: number;
  /** Maximum value. Defaults to `100`. */
  max?: number;
  /** Marks progress as indeterminate. */
  indeterminate?: boolean;
  /** Semantic color tone. Defaults to `'primary'`. */
  tone?: ProgressTone;
  /** Track height preset. Defaults to `'md'`. */
  size?: ProgressSize;
  /** Optional visible label above the bar. */
  label?: string;
  /** Displays percentage text alongside the label. */
  showValue?: boolean;
  /** Accessibility label override. */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

const HEIGHT_MAP: Record<ProgressSize, number> = {
  sm: 4,
  md: 8,
  lg: 12,
};

export function Progress({
  value = 0,
  max = 100,
  indeterminate = false,
  tone = 'primary',
  size = 'md',
  label,
  showValue = false,
  accessibilityLabel,
  style,
  testID,
}: ProgressProps) {
  const { theme } = useTheme();
  const safeMax = max > 0 && Number.isFinite(max) ? max : 100;
  const clampedValue = Math.min(Math.max(0, value), safeMax);
  const percentage = Math.round((clampedValue / safeMax) * 100);
  const trackHeight = HEIGHT_MAP[size];

  return (
    <View style={[styles.wrapper, { gap: theme.spacing.xs }, style]}>
      {label || showValue ? (
        <View style={styles.header}>
          {label ? (
            <Typography variant="label" color="baseContent">
              {label}
            </Typography>
          ) : (
            <View />
          )}
          {showValue && !indeterminate ? (
            <Typography variant="caption" weight="medium" color="baseContent">
              {percentage}%
            </Typography>
          ) : null}
        </View>
      ) : null}

      <View
        testID={testID}
        accessibilityRole="progressbar"
        accessibilityLabel={accessibilityLabel ?? label ?? 'Progreso'}
        accessibilityValue={indeterminate ? undefined : { min: 0, max: safeMax, now: clampedValue }}
        accessibilityState={{ busy: indeterminate }}
        style={[
          styles.track,
          {
            height: trackHeight,
            borderRadius: theme.radii.pill,
            backgroundColor: theme.colors.base300,
          },
        ]}
      >
        <View
          style={[
            styles.fill,
            {
              width: indeterminate ? '40%' : `${percentage}%`,
              borderRadius: theme.radii.pill,
              backgroundColor: theme.colors[tone],
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
