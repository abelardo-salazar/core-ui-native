import React, { useMemo } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export interface ColorSwatchOption {
  /** Unique color key or token value. */
  value: string;
  /** Accessible label for the swatch (e.g. `'Primario'`). */
  label: string;
  /** Fill color rendered inside the swatch. */
  color: string;
  /** Optional contrasting color for the selected checkmark. */
  contentColor?: string;
}

export interface ColorPickerProps {
  /** Selected swatch value. */
  value?: string;
  /** Called when a swatch is pressed. */
  onChange?: (value: string) => void;
  /** Custom swatch options. Defaults to semantic `CoreUITheme` colors. */
  options?: readonly ColorSwatchOption[];
  /** Optional section label. */
  label?: string;
  /** Distributes swatches evenly across the full width of the container. Defaults to `false`. */
  fullWidth?: boolean;
  /** Number of columns per row when `fullWidth` is enabled. Defaults to `4`. */
  columns?: number;
  /** Disables selection. */
  disabled?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function ColorPicker({
  value,
  onChange,
  options,
  label,
  fullWidth = false,
  columns = 4,
  disabled = false,
  style,
  testID,
}: ColorPickerProps) {
  const { theme } = useTheme();
  const columnCount = Math.max(1, Math.floor(columns));

  const resolvedOptions = useMemo<readonly ColorSwatchOption[]>(() => {
    if (options) {
      return options;
    }
    return [
      {
        value: 'primary',
        label: 'Primario',
        color: theme.colors.primary,
        contentColor: theme.colors.primaryContent,
      },
      {
        value: 'secondary',
        label: 'Secundario',
        color: theme.colors.secondary,
        contentColor: theme.colors.secondaryContent,
      },
      {
        value: 'accent',
        label: 'Acento',
        color: theme.colors.accent,
        contentColor: theme.colors.accentContent,
      },
      {
        value: 'neutral',
        label: 'Neutro',
        color: theme.colors.neutral,
        contentColor: theme.colors.neutralContent,
      },
      {
        value: 'info',
        label: 'Info',
        color: theme.colors.info,
        contentColor: theme.colors.infoContent,
      },
      {
        value: 'success',
        label: 'Éxito',
        color: theme.colors.success,
        contentColor: theme.colors.successContent,
      },
      {
        value: 'warning',
        label: 'Advertencia',
        color: theme.colors.warning,
        contentColor: theme.colors.warningContent,
      },
      {
        value: 'error',
        label: 'Error',
        color: theme.colors.error,
        contentColor: theme.colors.errorContent,
      },
    ];
  }, [options, theme.colors]);

  const renderSwatch = (option: ColorSwatchOption) => {
    const selected = value === option.value;
    return (
      <Pressable
        key={option.value}
        testID={testID ? `${testID}-swatch-${option.value}` : undefined}
        disabled={disabled}
        onPress={disabled ? undefined : () => onChange?.(option.value)}
        accessibilityRole="radio"
        accessibilityLabel={option.label}
        accessibilityState={{ selected, disabled }}
        style={({ pressed }) => [
          styles.swatch,
          {
            width: fullWidth ? theme.metrics.minTouchTarget : undefined,
            height: fullWidth ? theme.metrics.minTouchTarget : undefined,
            minWidth: theme.metrics.minTouchTarget,
            minHeight: theme.metrics.minTouchTarget,
            borderRadius: theme.radii.pill,
            backgroundColor: option.color,
            borderWidth: selected ? 3 : 1,
            borderColor: selected ? theme.colors.baseContent : theme.colors.base300,
            opacity: disabled ? 0.45 : pressed ? 0.8 : 1,
          },
        ]}
      >
        {selected ? (
          <Typography
            variant="bodySm"
            weight="bold"
            style={{ color: option.contentColor ?? theme.colors.base100 }}
          >
            ✓
          </Typography>
        ) : null}
      </Pressable>
    );
  };

  const rows: (ColorSwatchOption | null)[][] = [];
  if (fullWidth) {
    for (let i = 0; i < resolvedOptions.length; i += columnCount) {
      const row: (ColorSwatchOption | null)[] = resolvedOptions.slice(i, i + columnCount);
      while (row.length < columnCount) {
        row.push(null);
      }
      rows.push(row);
    }
  }

  return (
    <View testID={testID} style={[styles.container, { gap: theme.spacing.sm }, style]}>
      {label ? (
        <Typography variant="label" weight="medium" color="baseContent">
          {label}
        </Typography>
      ) : null}

      {fullWidth ? (
        <View
          testID={testID ? `${testID}-grid` : undefined}
          accessibilityRole="radiogroup"
          style={[styles.fullWidthGrid, { gap: theme.spacing.sm }]}
        >
          {rows.map((row, rowIndex) => (
            <View key={`row-${rowIndex}`} style={[styles.row, { gap: theme.spacing.sm }]}>
              {row.map((option, colIndex) =>
                option ? (
                  <View
                    key={option.value}
                    testID={testID ? `${testID}-cell-${option.value}` : undefined}
                    style={styles.cell}
                  >
                    {renderSwatch(option)}
                  </View>
                ) : (
                  <View key={`spacer-${rowIndex}-${colIndex}`} style={styles.cell} />
                ),
              )}
            </View>
          ))}
        </View>
      ) : (
        <View
          testID={testID ? `${testID}-grid` : undefined}
          accessibilityRole="radiogroup"
          style={[styles.grid, { gap: theme.spacing.sm }]}
        >
          {resolvedOptions.map(renderSwatch)}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  fullWidthGrid: {
    width: '100%',
  },
  row: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatch: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
