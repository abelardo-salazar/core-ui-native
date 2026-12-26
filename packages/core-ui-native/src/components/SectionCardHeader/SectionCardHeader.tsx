import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export type SectionCardHeaderActionsLayout = 'responsive' | 'inline';

export interface SectionCardHeaderProps {
  /** Primary heading content for the section card. */
  title: ReactNode;
  /** Optional supporting description shown below the title. */
  description?: ReactNode;
  /** Optional action controls. */
  actions?: ReactNode;
  /** Controls whether actions stack below (`responsive`) or sit inline (`inline`). Defaults to `'responsive'`. */
  actionsLayout?: SectionCardHeaderActionsLayout;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function SectionCardHeader({
  title,
  description,
  actions,
  actionsLayout = 'responsive',
  style,
  testID,
}: SectionCardHeaderProps) {
  const { theme } = useTheme();
  const isInline = actionsLayout === 'inline';

  return (
    <View
      testID={testID}
      style={[
        {
          flexDirection: isInline ? 'row' : 'column',
          alignItems: isInline ? 'flex-start' : 'stretch',
          justifyContent: isInline ? 'space-between' : 'flex-start',
          gap: isInline ? theme.spacing.md : theme.spacing.sm,
        },
        style,
      ]}
    >
      <View style={styles.textGroup}>
        {typeof title === 'string' || typeof title === 'number' ? (
          <Typography variant="h4" accessibilityRole="header">
            {title}
          </Typography>
        ) : (
          title
        )}
        {description !== undefined && description !== null ? (
          typeof description === 'string' || typeof description === 'number' ? (
            <Typography variant="bodySm" color="baseContentMuted">
              {description}
            </Typography>
          ) : (
            description
          )
        ) : null}
      </View>

      {actions !== undefined && actions !== null ? (
        <View style={[styles.actionsRow, { gap: theme.spacing.xs }]}>{actions}</View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  textGroup: {
    flex: 1,
    gap: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
});
