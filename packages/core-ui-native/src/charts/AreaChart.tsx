import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { Skeleton } from '../components/Skeleton';
import { Typography } from '../components/Typography';
import { getMinTouchHitSlop } from '../components/_internal/touchTarget';
import { useTheme } from '../theme/useTheme';
import type { ChartTone } from './BarChart';

export interface AreaChartDatum {
  /** Unique datum key. */
  key: string;
  /** Short X-axis label. */
  label: string;
  /** Numeric Y value. */
  value: number;
}

export interface AreaChartProps {
  /** Ordered data points. */
  data: readonly AreaChartDatum[];
  /** Plot height in points. Defaults to `160`. */
  height?: number;
  /** Semantic color tone. Defaults to `'primary'`. */
  tone?: ChartTone;
  /** Shows data point dots. Defaults to `true`. */
  showPoints?: boolean;
  /** Shows X-axis labels. Defaults to `true`. */
  showLabels?: boolean;
  /** Controlled selected point key. */
  selectedKey?: string;
  /** Called when a point is pressed. */
  onSelect?: (datum: AreaChartDatum) => void;
  /** Enables interactive touch tooltip/readout even without `onSelect`. Defaults to `true`. */
  interactive?: boolean;
  /** Formats numeric values for readout and accessibility labels. */
  valueFormatter?: (value: number) => string;
  /** Message shown when `data` is empty. Defaults to `'Sin datos para mostrar'`. */
  emptyText?: string;
  /** Shows loading skeleton state. Defaults to `false`. */
  loading?: boolean;
  /** Accessibility label for the chart container. */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function AreaChart({
  data,
  height = 160,
  tone = 'primary',
  showPoints = true,
  showLabels = true,
  selectedKey,
  onSelect,
  interactive = true,
  valueFormatter,
  emptyText = 'Sin datos para mostrar',
  loading = false,
  accessibilityLabel = 'Gráfica de área',
  style,
  testID,
}: AreaChartProps) {
  const { theme } = useTheme();
  const [plotWidth, setPlotWidth] = useState(280);
  const [internalSelectedKey, setInternalSelectedKey] = useState<string | undefined>(undefined);

  if (loading) {
    return (
      <View testID={testID} style={[styles.container, style]}>
        <Skeleton variant="rect" height={height} />
      </View>
    );
  }

  if (data.length === 0) {
    return (
      <View
        testID={testID}
        style={[
          styles.emptyBox,
          {
            height,
            backgroundColor: theme.colors.base200,
            borderRadius: theme.radii.btn,
            borderColor: theme.colors.base300,
          },
          style,
        ]}
      >
        <Typography variant="bodySm" color="baseContent" style={styles.muted}>
          {emptyText}
        </Typography>
      </View>
    );
  }

  const handleLayout = (event: LayoutChangeEvent) => {
    const nextWidth = Math.round(event.nativeEvent.layout.width);
    if (nextWidth > 0 && nextWidth !== plotWidth) {
      setPlotWidth(nextWidth);
    }
  };

  const values = data.map((d) => d.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = maxVal - minVal || 1;
  const padding = 14;
  const usableWidth = Math.max(plotWidth - padding * 2, 1);
  const usableHeight = Math.max(height - padding * 2, 1);
  const lineColor = theme.colors[tone];

  const points = data.map((datum, index) => {
    const x =
      data.length === 1 ? plotWidth / 2 : padding + (index / (data.length - 1)) * usableWidth;
    const y = padding + (1 - (datum.value - minVal) / range) * usableHeight;
    return { datum, x, y };
  });

  const activeKey = selectedKey ?? internalSelectedKey;
  const selectedDatum = activeKey ? data.find((d) => d.key === activeKey) : undefined;
  const isInteractive = interactive || Boolean(onSelect);
  const pointHitSlop = getMinTouchHitSlop(12, 12, theme.metrics.minTouchTarget);
  const formatVal = (v: number) => (valueFormatter ? valueFormatter(v) : String(v));

  const handlePointPress = (datum: AreaChartDatum) => {
    if (selectedKey === undefined) {
      setInternalSelectedKey((prev) => (prev === datum.key ? undefined : datum.key));
    }
    onSelect?.(datum);
  };

  const sliceWidth = data.length > 1 ? Math.max(usableWidth / (data.length - 1), 1) : 24;

  return (
    <View
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      style={[styles.container, { gap: theme.spacing.xs }, style]}
    >
      {selectedDatum ? (
        <View
          testID={testID ? `${testID}-selected` : undefined}
          accessible
          accessibilityLabel={`${selectedDatum.label}: ${formatVal(selectedDatum.value)}`}
          accessibilityLiveRegion="polite"
          style={[
            styles.selectedReadout,
            {
              backgroundColor: theme.colors.base200,
              borderColor: theme.colors.base300,
              borderWidth: 1,
              borderRadius: theme.radii.btn,
              paddingHorizontal: theme.spacing.sm,
              paddingVertical: theme.spacing.xs,
            },
          ]}
        >
          <Typography variant="caption" weight="medium" color="baseContentMuted">
            {selectedDatum.label}
          </Typography>
          <Typography variant="caption" weight="bold" color="primary" tabularNums>
            {formatVal(selectedDatum.value)}
          </Typography>
        </View>
      ) : null}

      <View
        onLayout={handleLayout}
        style={[
          styles.plot,
          {
            height,
            backgroundColor: theme.colors.base200,
            borderRadius: theme.radii.btn,
          },
        ]}
      >
        {points.map(({ datum, x, y }) => {
          const fillHeight = Math.max(height - y, 0);
          return (
            <View
              key={`area-${datum.key}`}
              style={[
                styles.areaSlice,
                {
                  left: x - sliceWidth / 2,
                  top: y,
                  width: sliceWidth,
                  height: fillHeight,
                  backgroundColor: lineColor,
                },
              ]}
            />
          );
        })}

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
              key={`seg-${point.datum.key}-${next.datum.key}`}
              style={[
                styles.segment,
                {
                  width: length,
                  left: midX - length / 2,
                  top: midY - 1,
                  backgroundColor: lineColor,
                  transform: [{ rotate: `${angleDeg}deg` }],
                },
              ]}
            />
          );
        })}

        {showPoints
          ? points.map(({ datum, x, y }) => {
              const selected = activeKey === datum.key;
              return (
                <Pressable
                  key={datum.key}
                  testID={testID ? `${testID}-point-${datum.key}` : undefined}
                  disabled={!isInteractive}
                  hitSlop={isInteractive ? pointHitSlop : undefined}
                  onPress={isInteractive ? () => handlePointPress(datum) : undefined}
                  accessibilityRole={isInteractive ? 'button' : 'text'}
                  accessibilityLabel={`${datum.label}: ${formatVal(datum.value)}`}
                  accessibilityState={isInteractive ? { selected } : undefined}
                  style={[
                    styles.point,
                    {
                      left: x - 6,
                      top: y - 6,
                      backgroundColor: selected ? theme.colors.base100 : lineColor,
                      borderColor: lineColor,
                      borderWidth: selected ? 3 : 2,
                    },
                  ]}
                />
              );
            })
          : null}
      </View>

      {showLabels ? (
        <View style={styles.labelsRow}>
          {data.map((datum) => (
            <Typography
              key={datum.key}
              variant="caption"
              weight={activeKey === datum.key ? 'bold' : 'regular'}
              numberOfLines={1}
              style={styles.labelItem}
            >
              {datum.label}
            </Typography>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  emptyBox: {
    width: '100%',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  muted: {
    opacity: 0.72,
  },
  plot: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  areaSlice: {
    position: 'absolute',
    opacity: 0.18,
  },
  segment: {
    position: 'absolute',
    height: 2,
  },
  point: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 9999,
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  labelItem: {
    flex: 1,
    textAlign: 'center',
  },
  selectedReadout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
  },
});
