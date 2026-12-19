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

export type TableColumnAlign = 'left' | 'center' | 'right';

export interface TableColumn<T> {
  /** Unique column key (also used to index row values if `render` is omitted). */
  key: string;
  /** Visible column header label. */
  header: string;
  /** Optional explicit width in points (useful with `horizontalScroll`). */
  width?: number;
  /** Flex factor when no fixed `width` is specified. Defaults to `1`. */
  flex?: number;
  /** Horizontal alignment. Numeric columns default to `'right'`. */
  align?: TableColumnAlign;
  /** Enables right alignment and `tabular-nums` typography. */
  numeric?: boolean;
  /** Custom cell renderer. */
  render?: (item: T, index: number) => ReactNode;
}

export interface TableProps<T> {
  /** Column definitions. */
  columns: readonly TableColumn<T>[];
  /** Row data items. */
  data: readonly T[];
  /** Extracts a unique key for each row. */
  keyExtractor: (item: T, index: number) => string;
  /** Enables horizontal scrolling for wide tables. Defaults to `false`. */
  horizontalScroll?: boolean;
  /** Keeps the header row fixed above the vertically scrolling body. Defaults to `false`. */
  stickyHeader?: boolean;
  /** Optional max height for the body when `stickyHeader` is `true`. */
  maxBodyHeight?: number;
  /** Selected row keys. */
  selectedKeys?: readonly string[];
  /** Enables row selection and calls back with the pressed row key. */
  onRowPress?: (item: T, key: string) => void;
  /** Title shown when `data` is empty. Defaults to `'Sin registros'`. */
  emptyTitle?: string;
  /** Optional description shown below `emptyTitle`. */
  emptyDescription?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function Table<T>({
  columns,
  data,
  keyExtractor,
  horizontalScroll = false,
  stickyHeader = false,
  maxBodyHeight = 320,
  selectedKeys,
  onRowPress,
  emptyTitle = 'Sin registros',
  emptyDescription,
  style,
  testID,
}: TableProps<T>) {
  const { theme } = useTheme();
  const selectedSet = new Set(selectedKeys ?? []);

  const getCellLayout = (column: TableColumn<T>): ViewStyle => {
    const align: TableColumnAlign = column.align ?? (column.numeric ? 'right' : 'left');
    return {
      ...(column.width !== undefined ? { width: column.width } : { flex: column.flex ?? 1 }),
      alignItems:
        align === 'right' ? 'flex-end' : align === 'center' ? 'center' : 'flex-start',
      justifyContent: 'center',
    };
  };

  const renderHeaderRow = () => (
    <View
      testID={testID ? `${testID}-header` : undefined}
      accessibilityRole="header"
      style={[
        styles.row,
        styles.headerRow,
        {
          backgroundColor: theme.colors.base200,
          borderBottomColor: theme.colors.base300,
          paddingHorizontal: theme.spacing.sm,
          paddingVertical: theme.spacing.sm,
          gap: theme.spacing.sm,
        },
      ]}
    >
      {columns.map((column) => {
        const align: TableColumnAlign = column.align ?? (column.numeric ? 'right' : 'left');
        return (
          <View key={column.key} style={getCellLayout(column)}>
            <Typography
              variant="caption"
              weight="bold"
              color="baseContent"
              align={align}
              numberOfLines={1}
            >
              {column.header}
            </Typography>
          </View>
        );
      })}
    </View>
  );

  const renderRows = () => {
    if (data.length === 0) {
      return (
        <View
          testID={testID ? `${testID}-empty` : undefined}
          style={[
            styles.emptyContainer,
            {
              padding: theme.spacing.lg,
              gap: theme.spacing.xs,
            },
          ]}
        >
          <Typography variant="bodySm" weight="medium" color="baseContent" align="center">
            {emptyTitle}
          </Typography>
          {emptyDescription ? (
            <Typography variant="caption" color="baseContentMuted" align="center">
              {emptyDescription}
            </Typography>
          ) : null}
        </View>
      );
    }

    return data.map((item, rowIndex) => {
      const rowKey = keyExtractor(item, rowIndex);
      const selected = selectedSet.has(rowKey);
      const isLast = rowIndex === data.length - 1;

      const rowContent = columns.map((column) => {
        const align: TableColumnAlign = column.align ?? (column.numeric ? 'right' : 'left');
        const rawValue = (item as Record<string, unknown>)[column.key];
        const cellNode = column.render ? (
          column.render(item, rowIndex)
        ) : (
          <Typography
            variant="bodySm"
            color="baseContent"
            align={align}
            tabularNums={column.numeric}
            numberOfLines={1}
          >
            {rawValue === null || rawValue === undefined ? '—' : String(rawValue)}
          </Typography>
        );

        return (
          <View key={column.key} style={getCellLayout(column)}>
            {cellNode}
          </View>
        );
      });

      const baseRowStyle: ViewStyle = {
        minHeight: theme.metrics.minTouchTarget,
        backgroundColor: selected ? theme.colors.base200 : theme.colors.base100,
        borderBottomWidth: isLast ? 0 : StyleSheet.hairlineWidth,
        borderBottomColor: theme.colors.base300,
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: theme.spacing.xs,
        gap: theme.spacing.sm,
      };

      if (onRowPress) {
        return (
          <Pressable
            key={rowKey}
            testID={testID ? `${testID}-row-${rowKey}` : undefined}
            onPress={() => onRowPress(item, rowKey)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={({ pressed }) => [
              styles.row,
              baseRowStyle,
              pressed && { backgroundColor: theme.colors.base200 },
            ]}
          >
            {rowContent}
          </Pressable>
        );
      }

      return (
        <View
          key={rowKey}
          testID={testID ? `${testID}-row-${rowKey}` : undefined}
          style={[styles.row, baseRowStyle]}
        >
          {rowContent}
        </View>
      );
    });
  };

  const tableContent = (
    <View style={styles.tableInner}>
      {renderHeaderRow()}
      {stickyHeader ? (
        <ScrollView
          testID={testID ? `${testID}-body-scroll` : undefined}
          style={{ maxHeight: maxBodyHeight }}
          nestedScrollEnabled
        >
          {renderRows()}
        </ScrollView>
      ) : (
        <View>{renderRows()}</View>
      )}
    </View>
  );

  return (
    <View
      testID={testID}
      style={[
        styles.container,
        {
          borderColor: theme.colors.base300,
          borderRadius: theme.radii.btn,
          backgroundColor: theme.colors.base100,
        },
        style,
      ]}
    >
      {horizontalScroll ? (
        <ScrollView horizontal showsHorizontalScrollIndicator>
          {tableContent}
        </ScrollView>
      ) : (
        tableContent
      )}
    </View>
  );
}

export const DataTable = Table;
export type DataTableProps<T> = TableProps<T>;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderWidth: 1,
    overflow: 'hidden',
  },
  tableInner: {
    minWidth: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRow: {
    borderBottomWidth: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
