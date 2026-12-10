import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export interface SectionHeaderProps {
  /** Section heading text. */
  title: string;
  /** Optional subtitle below the title. */
  subtitle?: string;
  /** Optional action button label. */
  actionLabel?: string;
  /** Callback invoked when the action button is pressed. */
  onActionPress?: () => void;
  /** Optional custom trailing element. */
  trailing?: ReactNode;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onActionPress,
  trailing,
  style,
  testID,
}: SectionHeaderProps) {
  const { theme } = useTheme();
  const actionHitSlop = getMinTouchHitSlop(64, 24, theme.metrics.minTouchTarget);

  return (
    <View testID={testID} style={[styles.container, { gap: theme.spacing.md }, style]}>
      <View style={styles.textGroup}>
        <Typography variant="h4">{title}</Typography>
        {subtitle ? (
          <Typography variant="bodySm" color="baseContent">
            {subtitle}
          </Typography>
        ) : null}
      </View>

      {trailing}

      {actionLabel && onActionPress ? (
        <Pressable
          onPress={onActionPress}
          hitSlop={actionHitSlop}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
        >
          <Typography variant="label" color="primary">
            {actionLabel}
          </Typography>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textGroup: {
    flex: 1,
    gap: 2,
  },
  actionButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
