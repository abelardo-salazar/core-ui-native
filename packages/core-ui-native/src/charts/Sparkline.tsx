import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../theme/useTheme';
import type { ChartTone } from './BarChart';

export interface SparklineProps {
  /** Ordered numeric values. */
  data: readonly number[];
  /** Explicit width in points. Defaults to container width via `onLayout`. */
  width?: number;
  /** Height in points. Defaults to `32`. */
  height?: number;
  /** Semantic color tone. Defaults to `'primary'`. */
  tone?: ChartTone;
  /** Line thickness in points. Defaults to `2`. */
  strokeWidth?: number;
  /** Renders a subtle dot at the last data point. Defaults to `false`. */
  showEndDot?: boolean;
  /** Accessibility label describing the trend. */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function Sparkline({
  data,
  width,
  height = 32,
  tone = 'primary',
  strokeWidth = 2,
  showEndDot = false,
  accessibilityLabel = 'Tendencia',
  style,
  testID,
}: SparklineProps) {
  const { theme } = useTheme();
  const [measuredWidth, setMeasuredWidth] = useState(width ?? 100);
  const resolvedWidth = width ?? measuredWidth;

  const handleLayout = (event: LayoutChangeEvent) => {
    if (width !== undefined) {
      return;
    }
    const nextWidth = Math.round(event.nativeEvent.layout.width);
    if (nextWidth > 0 && nextWidth !== measuredWidth) {
      setMeasuredWidth(nextWidth);
    }
  };

  if (data.length === 0) {
    return (
      <View
        testID={testID}
        accessible
        accessibilityRole="image"
        accessibilityLabel={accessibilityLabel}
        style={[styles.container, { height, width }, style]}
      />
    );
  }

  const minVal = Math.min(...data);
  const maxVal = Math.max(...data);
  const range = maxVal - minVal || 1;
  const padding = Math.max(strokeWidth, showEndDot ? 4 : 2);
  const usableWidth = Math.max(resolvedWidth - padding * 2, 1);
  const usableHeight = Math.max(height - padding * 2, 1);
  const lineColor = theme.colors[tone];

  const points = data.map((value, index) => {
    const x =
      data.length === 1 ? resolvedWidth / 2 : padding + (index / (data.length - 1)) * usableWidth;
    const y = padding + (1 - (value - minVal) / range) * usableHeight;
    return { x, y };
  });

  const lastPoint = points[points.length - 1];

  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      onLayout={handleLayout}
      style={[styles.container, { height, width }, style]}
    >
      {points.slice(0, -1).map((point, index) => {
        const next = points[index + 1];
        if (!next) {
          return null;
        }
        const dx = next.x - point.x;
        const dy = next.y - point.y;
        const length = Math.sqrt(dx * dx + dy * dy);
        const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
        const midX = (point.x + next.x) / 2;
        const midY = (point.y + next.y) / 2;

        return (
          <View
            key={`sp-${index}`}
            style={[
              styles.segment,
              {
                width: length,
                height: strokeWidth,
                left: midX - length / 2,
                top: midY - strokeWidth / 2,
                backgroundColor: lineColor,
                borderRadius: strokeWidth / 2,
                transform: [{ rotate: `${angleDeg}deg` }],
              },
            ]}
          />
        );
      })}

      {(showEndDot || data.length === 1) && lastPoint ? (
        <View
          testID={testID ? `${testID}-end-dot` : undefined}
          style={[
            styles.dot,
            {
              width: strokeWidth * 3,
              height: strokeWidth * 3,
              borderRadius: (strokeWidth * 3) / 2,
              left: lastPoint.x - strokeWidth * 1.5,
              top: lastPoint.y - strokeWidth * 1.5,
              backgroundColor: lineColor,
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
  },
  segment: {
    position: 'absolute',
  },
  dot: {
    position: 'absolute',
  },
});
