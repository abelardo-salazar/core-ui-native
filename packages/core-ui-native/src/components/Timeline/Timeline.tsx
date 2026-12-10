import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export type TimelineItemStatus = 'completed' | 'current' | 'upcoming' | 'error';

export interface TimelineItemData {
  /** Unique item identifier. */
  id: string;
  /** Event title. */
  title: string;
  /** Optional supporting description. */
  description?: string;
  /** Optional formatted timestamp. */
  timestamp?: string;
  /** Visual status of the step. Defaults to `'upcoming'`. */
  status?: TimelineItemStatus;
}

export interface TimelineProps {
  /** Ordered list of timeline events. */
  items: readonly TimelineItemData[];
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function Timeline({ items, style, testID }: TimelineProps) {
  const { theme } = useTheme();

  const statusColorMap: Record<TimelineItemStatus, string> = {
    completed: theme.colors.success,
    current: theme.colors.primary,
    error: theme.colors.error,
    upcoming: theme.colors.base300,
  };

  return (
    <View testID={testID} style={[styles.list, style]}>
      {items.map((item, index) => {
        const status = item.status ?? 'upcoming';
        const isLast = index === items.length - 1;
        const dotColor = statusColorMap[status];

        return (
          <View key={item.id} style={[styles.itemRow, { gap: theme.spacing.md }]}>
            <View style={styles.rail} accessibilityElementsHidden>
              <View
                style={[
                  styles.dot,
                  {
                    backgroundColor: dotColor,
                    borderColor: status === 'current' ? theme.colors.base100 : dotColor,
                    borderWidth: status === 'current' ? 2 : 0,
                  },
                ]}
              />
              {!isLast ? (
                <View style={[styles.connector, { backgroundColor: theme.colors.base300 }]} />
              ) : null}
            </View>

            <View style={[styles.content, { paddingBottom: isLast ? 0 : theme.spacing.md }]}>
              <View style={styles.headerRow}>
                <Typography variant="label" weight="bold" style={styles.title}>
                  {item.title}
                </Typography>
                {item.timestamp ? (
                  <Typography variant="caption" color="baseContent">
                    {item.timestamp}
                  </Typography>
                ) : null}
              </View>
              {item.description ? (
                <Typography variant="bodySm" color="baseContent">
                  {item.description}
                </Typography>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    width: '100%',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  rail: {
    width: 16,
    alignItems: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 4,
  },
  connector: {
    width: 2,
    flex: 1,
    marginTop: 4,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    flex: 1,
  },
});
