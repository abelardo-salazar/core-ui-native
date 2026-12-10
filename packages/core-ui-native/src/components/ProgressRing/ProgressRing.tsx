import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export type ProgressRingTone =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'error';

export interface ProgressRingProps {
  /** Current progress value in `[0, max]`. Defaults to `0`. */
  value?: number;
  /** Maximum value. Defaults to `100`. */
  max?: number;
  /** Outer diameter in points. Defaults to `56`. */
  size?: number;
  /** Ring stroke thickness in points. Defaults to `6`. */
  strokeWidth?: number;
  /** Semantic color tone. Defaults to `'primary'`. */
  tone?: ProgressRingTone;
  /** Displays percentage inside the ring when `children` is omitted. */
  showValue?: boolean;
  /** Optional label below the ring. */
  label?: string;
  /** Custom center content. */
  children?: ReactNode;
  /** Accessibility label override. */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function ProgressRing({
  value = 0,
  max = 100,
  size = 56,
  strokeWidth = 6,
  tone = 'primary',
  showValue = false,
  label,
  children,
  accessibilityLabel,
  style,
  testID,
}: ProgressRingProps) {
  const { theme } = useTheme();
  const safeMax = max > 0 && Number.isFinite(max) ? max : 100;
  const clampedValue = Math.min(Math.max(0, value), safeMax);
  const ratio = clampedValue / safeMax;
  const percentage = Math.round(ratio * 100);

  const half = size / 2;
  const rightRotation = Math.min(ratio, 0.5) * 360 - 180;
  const leftRotation = Math.max(ratio - 0.5, 0) * 360 - 180;
  const ringColor = theme.colors[tone];

  return (
    <View style={[styles.wrapper, { gap: theme.spacing.xs }, style]}>
      <View
        testID={testID}
        accessibilityRole="progressbar"
        accessibilityLabel={accessibilityLabel ?? label ?? 'Progreso circular'}
        accessibilityValue={{ min: 0, max: safeMax, now: clampedValue }}
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius: half,
            borderWidth: strokeWidth,
            borderColor: theme.colors.base300,
          },
        ]}
      >
        <View style={[styles.halfClip, { width: half, height: size, right: 0 }]}>
          <View
            style={[
              styles.halfCircle,
              {
                width: size,
                height: size,
                borderRadius: half,
                borderWidth: strokeWidth,
                borderColor: ringColor,
                right: 0,
                transform: [{ rotate: `${rightRotation}deg` }],
              },
            ]}
          />
        </View>

        {ratio > 0.5 ? (
          <View style={[styles.halfClip, { width: half, height: size, left: 0 }]}>
            <View
              style={[
                styles.halfCircle,
                {
                  width: size,
                  height: size,
                  borderRadius: half,
                  borderWidth: strokeWidth,
                  borderColor: ringColor,
                  left: 0,
                  transform: [{ rotate: `${leftRotation}deg` }],
                },
              ]}
            />
          </View>
        ) : null}

        <View style={styles.center}>
          {children ??
            (showValue ? (
              <Typography variant="caption" weight="bold" color="baseContent">
                {percentage}%
              </Typography>
            ) : null)}
        </View>
      </View>

      {label ? (
        <Typography variant="caption" color="baseContent" align="center">
          {label}
        </Typography>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  ring: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  halfClip: {
    position: 'absolute',
    top: 0,
    overflow: 'hidden',
  },
  halfCircle: {
    position: 'absolute',
    top: 0,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
