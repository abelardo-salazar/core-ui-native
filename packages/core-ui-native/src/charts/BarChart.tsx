import React, { useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Skeleton } from '../components/Skeleton';
import { Typography } from '../components/Typography';
import { useTheme } from '../theme/useTheme';

export type ChartTone =
  'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';

export interface BarChartDatum {
  /** Unique datum key. */
  key: string;
  /** Short category label. */
  label: string;
  /** Numeric value. */
  value: number;
  /** Optional semantic color tone. */
  tone?: ChartTone;
}

export interface BarChartProps {
  /** Chart data points. */
  data: readonly BarChartDatum[];
  /** Chart plot height in points. Defaults to `160`. */
  height?: number;
  /** Optional explicit maximum scale value. */
  maxValue?: number;
  /** Shows numeric values above each bar. Defaults to `true`. */
  showValues?: boolean;
  /** Shows category labels below each bar. Defaults to `true`. */
  showLabels?: boolean;
  /** Currently selected datum key. */
  selectedKey?: string;
  /** Called when a bar is pressed. */
  onSelect?: (datum: BarChartDatum) => void;
  /** Enables interactive touch tooltip/readout even without `onSelect`. Defaults to `true`. */
  interactive?: boolean;
  /** Formats numeric values for display and accessibility labels. */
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

export function BarChart({
  data,
  height = 160,
  maxValue,
  showValues = true,
  showLabels = true,
  selectedKey,
  onSelect,
  interactive = true,
  valueFormatter,
  emptyText = 'Sin datos para mostrar',
  loading = false,
  accessibilityLabel = 'Gráfica de barras',
  style,
  testID,
}: BarChartProps) {
  const { theme } = useTheme();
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

  const computedMax =
    maxValue && maxValue > 0 ? maxValue : Math.max(...data.map((d) => Math.max(0, d.value)), 1);
  const formatVal = (v: number) => (valueFormatter ? valueFormatter(v) : String(v));
  const activeKey = selectedKey ?? internalSelectedKey;
  const selectedDatum = activeKey ? data.find((d) => d.key === activeKey) : undefined;
  const isInteractive = interactive || Boolean(onSelect);

  const handleBarPress = (datum: BarChartDatum) => {
    if (selectedKey === undefined) {
      setInternalSelectedKey((prev) => (prev === datum.key ? undefined : datum.key));
    }
    onSelect?.(datum);
  };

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

      <View style={[styles.plotArea, { height, gap: theme.spacing.sm }]}>
        {data.map((datum) => {
          const safeValue = Math.max(0, datum.value);
          const ratio = Math.min(safeValue / computedMax, 1);
          const barHeight = Math.max(4, Math.round(ratio * (height - 28)));
          const toneColor = theme.colors[datum.tone ?? 'primary'];
          const selected = activeKey === datum.key;
          const formattedValue = formatVal(datum.value);

          return (
            <Pressable
              key={datum.key}
              testID={testID ? `${testID}-bar-${datum.key}` : undefined}
              disabled={!isInteractive}
              onPress={isInteractive ? () => handleBarPress(datum) : undefined}
              accessibilityRole={isInteractive ? 'button' : 'text'}
              accessibilityLabel={`${datum.label}: ${formattedValue}`}
              accessibilityState={isInteractive ? { selected } : undefined}
              style={styles.column}
            >
              {showValues ? (
                <Typography variant="caption" weight={selected ? 'bold' : 'regular'} tabularNums>
                  {formattedValue}
                </Typography>
              ) : null}

              <View
                style={[
                  styles.barTrack,
                  {
                    backgroundColor: theme.colors.base200,
                    borderRadius: theme.radii.sm,
                  },
                ]}
              >
                <View
                  style={[
                    styles.barFill,
                    {
                      height: barHeight,
                      backgroundColor: toneColor,
                      borderRadius: theme.radii.sm,
                      opacity: activeKey && !selected ? 0.55 : 1,
                    },
                  ]}
                />
              </View>

              {showLabels ? (
                <Typography
                  variant="caption"
                  weight={selected ? 'bold' : 'regular'}
                  numberOfLines={1}
                >
                  {datum.label}
                </Typography>
              ) : null}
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
  plotArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: '100%',
  },
  column: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
  },
  barTrack: {
    width: '100%',
    flex: 1,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
  },
  selectedReadout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
  },
});
