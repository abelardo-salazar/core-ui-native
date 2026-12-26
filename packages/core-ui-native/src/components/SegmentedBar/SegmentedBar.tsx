import React from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { useThemedStyles } from '../../theme/useThemedStyles';
import { Typography } from '../Typography';

export type SegmentedBarTone =
  'primary' | 'secondary' | 'accent' | 'neutral' | 'info' | 'success' | 'warning' | 'error';

export type SegmentedBarSize = 'sm' | 'md' | 'lg';

export interface SegmentedBarSegment {
  id: string;
  label: string;
  value: number;
  tone?: SegmentedBarTone;
  color?: string;
  formattedValue?: string;
}

export interface SegmentedBarProps {
  /** Segments to render proportionally across the horizontal bar. */
  segments: SegmentedBarSegment[];
  /** Optional explicit total denominator; defaults to the sum of positive segment values. */
  total?: number;
  /** Bar thickness preset. Defaults to `'md'`. */
  size?: SegmentedBarSize;
  /** Renders the color-coded legend beneath the bar. Defaults to `true`. */
  showLegend?: boolean;
  /** Appends rounded percentage values in the legend. Defaults to `false`. */
  showPercentages?: boolean;
  /** Optional message rendered when there are no positive segments or total is 0. */
  emptyMessage?: string;
  /** Optional muted footnote rendered below the bar and legend. */
  footnote?: string;
  /** Accessibility label describing the progress bar. */
  accessibilityLabel?: string;
  /** Optional outer container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

const HEIGHT_MAP: Record<SegmentedBarSize, number> = {
  sm: 6,
  md: 10,
  lg: 14,
};

export function SegmentedBar({
  segments,
  total,
  size = 'md',
  showLegend = true,
  showPercentages = false,
  emptyMessage,
  footnote,
  accessibilityLabel,
  style,
  testID,
}: SegmentedBarProps) {
  const { theme } = useTheme();
  const barHeight = HEIGHT_MAP[size];

  const styles = useThemedStyles((t) => ({
    container: {
      gap: t.spacing.sm,
    },
    track: {
      width: '100%',
      height: barHeight,
      borderRadius: t.radii.pill,
      backgroundColor: t.colors.base200,
      flexDirection: 'row',
      overflow: 'hidden',
    },
    legend: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: t.spacing.md,
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: t.spacing.xs,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: t.radii.pill,
    },
  }));

  const positiveSegments = segments.filter((seg) => Number.isFinite(seg.value) && seg.value > 0);
  const positiveSum = positiveSegments.reduce((sum, seg) => sum + seg.value, 0);
  const resolvedTotal = total !== undefined ? Math.max(total, 0) : positiveSum;
  const isEmpty = positiveSegments.length === 0 || resolvedTotal <= 0;

  const resolveColor = (segment: SegmentedBarSegment): string => {
    if (segment.color) {
      return segment.color;
    }
    const tone = segment.tone ?? 'primary';
    return theme.colors[tone];
  };

  return (
    <View testID={testID} style={[styles.container, style]}>
      {isEmpty && emptyMessage ? (
        <Typography variant="bodySm" color="baseContentMuted">
          {emptyMessage}
        </Typography>
      ) : (
        <>
          <View
            testID={testID ? `${testID}-track` : undefined}
            accessibilityRole="progressbar"
            accessibilityLabel={accessibilityLabel ?? 'Barra segmentada'}
            style={styles.track}
          >
            {resolvedTotal > 0
              ? positiveSegments.map((segment) => (
                  <View
                    key={segment.id}
                    testID={testID ? `${testID}-segment-${segment.id}` : undefined}
                    style={{
                      flex: segment.value,
                      height: '100%',
                      backgroundColor: resolveColor(segment),
                    }}
                  />
                ))
              : null}
            {resolvedTotal > positiveSum ? (
              <View style={{ flex: resolvedTotal - positiveSum, height: '100%' }} />
            ) : null}
          </View>

          {showLegend && segments.length > 0 ? (
            <View style={styles.legend}>
              {segments.map((segment) => {
                const pct =
                  resolvedTotal > 0 && segment.value > 0
                    ? Math.round((segment.value / resolvedTotal) * 100)
                    : 0;
                const metaParts: string[] = [];
                if (segment.formattedValue) {
                  metaParts.push(segment.formattedValue);
                }
                if (showPercentages) {
                  metaParts.push(`${pct}%`);
                }

                return (
                  <View key={segment.id} style={styles.legendItem}>
                    <View style={[styles.dot, { backgroundColor: resolveColor(segment) }]} />
                    <Typography variant="caption" color="baseContent">
                      {segment.label}
                    </Typography>
                    {metaParts.length > 0 ? (
                      <Typography variant="caption" color="baseContentMuted" tabularNums>
                        {metaParts.join(' · ')}
                      </Typography>
                    ) : null}
                  </View>
                );
              })}
            </View>
          ) : null}
        </>
      )}

      {footnote ? (
        <Typography variant="caption" color="baseContentMuted">
          {footnote}
        </Typography>
      ) : null}
    </View>
  );
}

/** Alias of `SegmentedBar` for semantic progress bar consumption. */
export const SegmentedProgressBar = SegmentedBar;
export type SegmentedProgressBarProps = SegmentedBarProps;
export type SegmentedProgressBarSegment = SegmentedBarSegment;
export type SegmentedProgressBarSize = SegmentedBarSize;
export type SegmentedProgressBarTone = SegmentedBarTone;

/** Alias of `SegmentedBar` for parity with stacked progress naming. */
export const StackedProgress = SegmentedBar;
export type StackedProgressProps = SegmentedBarProps;
export type StackedProgressSegment = SegmentedBarSegment;
