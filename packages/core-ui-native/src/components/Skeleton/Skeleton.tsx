import React, { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  StyleSheet,
  View,
  type DimensionValue,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';

export type SkeletonVariant = 'text' | 'rect' | 'circle';

export interface SkeletonProps {
  /** Shape preset. Defaults to `'rect'`. */
  variant?: SkeletonVariant;
  /** Width of the skeleton placeholder. */
  width?: DimensionValue;
  /** Height of the skeleton placeholder. */
  height?: DimensionValue;
  /** Custom border radius override. */
  radius?: number;
  /** Number of lines when `variant="text"`. Defaults to `1`. */
  lines?: number;
  /** Enables pulse animation when reduce-motion is off. Defaults to `true`. */
  animated?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function Skeleton({
  variant = 'rect',
  width,
  height,
  radius,
  lines = 1,
  animated = true,
  style,
  testID,
}: SkeletonProps) {
  const { theme } = useTheme();
  const opacity = useRef(new Animated.Value(1)).current;
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (active) setReduceMotion(enabled);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!animated || reduceMotion) {
      opacity.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.45,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 750,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();

    return () => {
      loop.stop();
    };
  }, [animated, reduceMotion, opacity]);

  if (variant === 'text') {
    const lineCount = Math.max(1, lines);
    const lineHeight = height ?? 14;
    const lineRadius = radius ?? theme.radii.sm;

    return (
      <View
        testID={testID}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[styles.textStack, { gap: theme.spacing.xs }, style]}
      >
        {Array.from({ length: lineCount }, (_, index) => {
          const isLast = index === lineCount - 1 && lineCount > 1;
          return (
            <Animated.View
              key={index}
              style={{
                width: isLast ? '70%' : (width ?? '100%'),
                height: lineHeight,
                borderRadius: lineRadius,
                backgroundColor: theme.colors.base300,
                opacity,
              }}
            />
          );
        })}
      </View>
    );
  }

  const circleSize = typeof width === 'number' ? width : typeof height === 'number' ? height : 40;
  const resolvedWidth: DimensionValue = variant === 'circle' ? circleSize : (width ?? '100%');
  const resolvedHeight: DimensionValue = variant === 'circle' ? circleSize : (height ?? 48);
  const resolvedRadius =
    radius ?? (variant === 'circle' ? circleSize / 2 : theme.radii.btn);

  return (
    <Animated.View
      testID={testID}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        {
          width: resolvedWidth,
          height: resolvedHeight,
          borderRadius: resolvedRadius,
          backgroundColor: theme.colors.base300,
          opacity,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  textStack: {
    width: '100%',
  },
});
