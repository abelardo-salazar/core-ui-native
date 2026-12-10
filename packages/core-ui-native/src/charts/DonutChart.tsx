import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Skeleton } from '../components/Skeleton';
import { Typography } from '../components/Typography';
import { useTheme } from '../theme/useTheme';
import type { ChartTone } from './BarChart';

export interface DonutChartSegment {
  /** Unique segment key. */
  key: string;
  /** Segment label. */
  label: string;
  /** Segment numeric value. */
  value: number;
  /** Optional semantic color tone. */
  tone?: ChartTone;
}

export interface DonutChartProps {
  /** Distribution segments. */
  data: readonly DonutChartSegment[];
  /** Primary metric shown in the summary badge. */
  centerValue?: string;
  /** Supporting label for the summary metric. */
  centerLabel?: string;
  /** Currently selected segment key. */
  selectedKey?: string;
  /** Called when a legend segment is pressed. */
  onSelect?: (segment: DonutChartSegment) => void;
  /** Message shown when `data` is empty or total is 0. Defaults to `'Sin datos para mostrar'`. */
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

const DEFAULT_TONES: readonly ChartTone[] = [
  'primary',
  'secondary',
  'accent',
  'info',
  'success',
  'warning',
];

export function DonutChart({
  data,
  centerValue,
  centerLabel,
  selectedKey,
  onSelect,
  emptyText = 'Sin datos para mostrar',
  loading = false,
  accessibilityLabel = 'Gráfica de distribución',
  style,
  testID,
}: DonutChartProps) {
  const { theme } = useTheme();

  if (loading) {
    return (
      <View testID={testID} style={[styles.container, style]}>
        <Skeleton variant="rect" height={120} />
      </View>
    );
  }

  const total = data.reduce((acc, item) => acc + Math.max(0, item.value), 0);

  if (data.length === 0 || total === 0) {
    return (
      <View
        testID={testID}
        style={[
          styles.emptyBox,
          {
            backgroundColor: theme.colors.base200,
            borderRadius: theme.radii.btn,
            borderColor: theme.colors.base300,
            padding: theme.spacing.lg,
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

  return (
    <View
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      style={[styles.container, { gap: theme.spacing.md }, style]}
    >
      {centerValue || centerLabel ? (
        <View style={styles.summaryRow}>
          {centerValue ? (
            <Typography variant="h2" color="primary">
              {centerValue}
            </Typography>
          ) : null}
          {centerLabel ? (
            <Typography variant="caption" color="baseContent" style={styles.muted}>
              {centerLabel}
            </Typography>
          ) : null}
        </View>
      ) : null}

      <View
        style={[
          styles.segmentedBar,
          {
            backgroundColor: theme.colors.base200,
            borderRadius: theme.radii.pill,
          },
        ]}
      >
        {data.map((segment, index) => {
          const ratio = Math.max(0, segment.value) / total;
          const tone = segment.tone ?? DEFAULT_TONES[index % DEFAULT_TONES.length] ?? 'primary';
          const selected = selectedKey === segment.key;
          return (
            <View
              key={segment.key}
              style={{
                flex: Math.max(ratio, 0.02),
                height: '100%',
                backgroundColor: theme.colors[tone],
                opacity: selectedKey && !selected ? 0.45 : 1,
              }}
            />
          );
        })}
      </View>

      <View style={[styles.legend, { gap: theme.spacing.xs }]}>
        {data.map((segment, index) => {
          const pct = Math.round((Math.max(0, segment.value) / total) * 100);
          const tone = segment.tone ?? DEFAULT_TONES[index % DEFAULT_TONES.length] ?? 'primary';
          const selected = selectedKey === segment.key;
          const interactive = Boolean(onSelect);

          return (
            <Pressable
              key={segment.key}
              testID={testID ? `${testID}-segment-${segment.key}` : undefined}
              disabled={!interactive}
              onPress={interactive ? () => onSelect?.(segment) : undefined}
              accessibilityRole={interactive ? 'button' : 'text'}
              accessibilityLabel={`${segment.label}: ${pct}%`}
              accessibilityState={interactive ? { selected } : undefined}
              style={({ pressed }) => [
                styles.legendItem,
                {
                  minHeight: theme.metrics.minTouchTarget,
                  borderRadius: theme.radii.btn,
                  paddingHorizontal: theme.spacing.sm,
                  backgroundColor: selected || pressed ? theme.colors.base200 : 'transparent',
                },
              ]}
            >
              <View style={[styles.dot, { backgroundColor: theme.colors[tone] }]} />
              <Typography
                variant="bodySm"
                weight={selected ? 'bold' : 'regular'}
                style={styles.legendLabel}
              >
                {segment.label}
              </Typography>
              <Typography variant="label" weight="bold">
                {pct}%
              </Typography>
            </Pressable>
          );
        })}
      </View>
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
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  segmentedBar: {
    flexDirection: 'row',
    height: 16,
    width: '100%',
    overflow: 'hidden',
    gap: 2,
  },
  legend: {
    width: '100%',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 9999,
  },
  legendLabel: {
    flex: 1,
  },
});
