import React, { type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export interface IconOption {
  /** Unique icon key. */
  value: string;
  /** Accessible label for the icon option. */
  label: string;
  /** Icon node or render function receiving resolved color and size. */
  icon: ReactNode | ((props: { color: string; size: number }) => ReactNode);
}

export interface IconPickerProps {
  /** Available icon options. */
  options: readonly IconOption[];
  /** Selected icon value. */
  value?: string;
  /** Called when an icon option is pressed. */
  onChange?: (value: string) => void;
  /** Optional section label. */
  label?: string;
  /** Distributes icon buttons across the full width of the container in a uniform grid. Defaults to `true`. */
  fullWidth?: boolean;
  /** Number of columns per row when `fullWidth` is enabled. Defaults to `4`. */
  columns?: number;
  /**
   * Optional maximum height for the grid container; enables vertical scrolling when exceeded.
   * @deprecated Prefer compact non-scrolling grids inside modals and forms so all options are visible at a glance.
   */
  maxHeight?: number;
  /** Disables selection. */
  disabled?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function IconPicker({
  options,
  value,
  onChange,
  label,
  fullWidth = true,
  columns = 4,
  maxHeight,
  disabled = false,
  style,
  testID,
}: IconPickerProps) {
  const { theme } = useTheme();
  const columnCount = Math.max(1, Math.floor(columns));

  const renderTile = (option: IconOption) => {
    const selected = value === option.value;
    const iconColor = selected ? theme.colors.primaryContent : theme.colors.baseContent;
    const renderedIcon =
      typeof option.icon === 'function' ? (
        option.icon({ color: iconColor, size: 20 })
      ) : typeof option.icon === 'string' ? (
        <Typography variant="body" style={{ color: iconColor }}>
          {option.icon}
        </Typography>
      ) : (
        option.icon
      );

    return (
      <Pressable
        key={option.value}
        testID={testID ? `${testID}-icon-${option.value}` : undefined}
        disabled={disabled}
        onPress={disabled ? undefined : () => onChange?.(option.value)}
        accessibilityRole="radio"
        accessibilityLabel={option.label}
        accessibilityState={{ selected, disabled }}
        style={({ pressed }) => [
          styles.tile,
          fullWidth && styles.tileFullWidth,
          {
            minWidth: theme.metrics.minTouchTarget,
            minHeight: theme.metrics.minTouchTarget,
            height: fullWidth ? theme.metrics.minTouchTarget : undefined,
            borderRadius: theme.radii.btn,
            borderWidth: selected ? 2 : 1,
            borderColor: selected ? theme.colors.primary : theme.colors.base300,
            backgroundColor: selected
              ? theme.colors.primary
              : pressed && !disabled
                ? theme.colors.base200
                : theme.colors.base100,
            opacity: disabled ? 0.45 : 1,
          },
        ]}
      >
        {renderedIcon}
      </Pressable>
    );
  };

  const rows: (IconOption | null)[][] = [];
  if (fullWidth) {
    for (let i = 0; i < options.length; i += columnCount) {
      const row: (IconOption | null)[] = options.slice(i, i + columnCount);
      while (row.length < columnCount) {
        row.push(null);
      }
      rows.push(row);
    }
  }

  const gridContent = fullWidth ? (
    <View
      testID={testID ? `${testID}-grid` : undefined}
      accessibilityRole="radiogroup"
      style={[styles.fullWidthGrid, { gap: theme.spacing.sm }]}
    >
      {rows.map((row, rowIndex) => (
        <View key={`row-${rowIndex}`} style={[styles.row, { gap: theme.spacing.sm }]}>
          {row.map((option, colIndex) =>
            option ? (
              <View key={option.value} style={styles.cell}>
                {renderTile(option)}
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
      {options.map(renderTile)}
    </View>
  );

  return (
    <View testID={testID} style={[styles.container, { gap: theme.spacing.sm }, style]}>
      {label ? (
        <Typography variant="label" weight="medium" color="baseContent">
          {label}
        </Typography>
      ) : null}

      {maxHeight !== undefined ? (
        <ScrollView
          testID={testID ? `${testID}-scroll` : undefined}
          nestedScrollEnabled
          style={{ maxHeight }}
          showsVerticalScrollIndicator
        >
          {gridContent}
        </ScrollView>
      ) : (
        gridContent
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
  },
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileFullWidth: {
    width: '100%',
  },
});
