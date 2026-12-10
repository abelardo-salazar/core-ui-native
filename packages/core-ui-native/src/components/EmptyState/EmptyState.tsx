import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Button } from '../Button';
import { Typography } from '../Typography';

export interface EmptyStateProps {
  /** Optional illustration or icon above the title. */
  icon?: ReactNode;
  /** Primary empty-state heading. */
  title: string;
  /** Optional supporting explanation. */
  description?: string;
  /** Primary action button label. */
  actionLabel?: string;
  /** Callback for the primary action button. */
  onActionPress?: () => void;
  /** Secondary action button label. */
  secondaryActionLabel?: string;
  /** Callback for the secondary action button. */
  onSecondaryActionPress?: () => void;
  /** Uses tighter vertical padding when `true`. */
  compact?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onActionPress,
  secondaryActionLabel,
  onSecondaryActionPress,
  compact = false,
  style,
  testID,
}: EmptyStateProps) {
  const { theme } = useTheme();

  return (
    <View
      testID={testID}
      style={[
        styles.container,
        {
          paddingVertical: compact ? theme.spacing.lg : theme.spacing['2xl'],
          paddingHorizontal: theme.spacing.lg,
          gap: theme.spacing.sm,
        },
        style,
      ]}
    >
      {icon ? <View style={styles.iconSlot}>{icon}</View> : null}

      <Typography variant="h3" align="center">
        {title}
      </Typography>

      {description ? (
        <Typography variant="bodySm" align="center" color="baseContent">
          {description}
        </Typography>
      ) : null}

      {(actionLabel && onActionPress) || (secondaryActionLabel && onSecondaryActionPress) ? (
        <View style={[styles.actions, { gap: theme.spacing.sm, marginTop: theme.spacing.sm }]}>
          {actionLabel && onActionPress ? (
            <Button variant="primary" onPress={onActionPress}>
              {actionLabel}
            </Button>
          ) : null}
          {secondaryActionLabel && onSecondaryActionPress ? (
            <Button variant="outline" onPress={onSecondaryActionPress}>
              {secondaryActionLabel}
            </Button>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSlot: {
    marginBottom: 4,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
