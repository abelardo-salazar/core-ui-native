import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Divider } from '../Layout';
import { Typography } from '../Typography';

export interface ListItemProps {
  /** Primary item title. */
  title: string;
  /** Optional secondary subtitle below title. */
  subtitle?: string;
  /** Optional supporting description below subtitle. */
  description?: string;
  /** Optional leading slot (e.g., Avatar, icon). */
  leading?: ReactNode;
  /** Optional trailing slot (e.g., Badge, Switch, value). */
  trailing?: ReactNode;
  /** Renders a subtle chevron indicator on the trailing edge. */
  showChevron?: boolean;
  /** Optional press handler; turns the item into an accessible button. */
  onPress?: () => void;
  /** Disables interaction when `onPress` is provided. */
  disabled?: boolean;
  /** Marks the item as selected. */
  selected?: boolean;
  /** Renders a bottom divider. */
  divider?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
  /** Accessibility label override. */
  accessibilityLabel?: string;
  /** Accessibility hint for interactive items. */
  accessibilityHint?: string;
}

export function ListItem({
  title,
  subtitle,
  description,
  leading,
  trailing,
  showChevron = false,
  onPress,
  disabled = false,
  selected = false,
  divider = false,
  style,
  testID,
  accessibilityLabel,
  accessibilityHint,
}: ListItemProps) {
  const { theme } = useTheme();
  const minHeight = Math.max(48, theme.metrics.minTouchTarget);

  const content = (
    <View
      style={[
        styles.row,
        {
          minHeight,
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
          gap: theme.spacing.md,
          backgroundColor: selected ? theme.colors.base200 : 'transparent',
        },
        style,
      ]}
    >
      {leading ? <View style={styles.slot}>{leading}</View> : null}

      <View style={[styles.body, { gap: 2 }]}>
        <Typography variant="body" weight="medium" color={selected ? 'primary' : 'baseContent'}>
          {title}
        </Typography>
        {subtitle ? (
          <Typography variant="bodySm" color="baseContent">
            {subtitle}
          </Typography>
        ) : null}
        {description ? (
          <Typography variant="caption" color="baseContent">
            {description}
          </Typography>
        ) : null}
      </View>

      {trailing ? <View style={styles.slot}>{trailing}</View> : null}

      {showChevron ? (
        <Typography variant="h4" color="baseContent" accessibilityElementsHidden>
          ›
        </Typography>
      ) : null}
    </View>
  );

  return (
    <View>
      {onPress ? (
        <Pressable
          testID={testID}
          disabled={disabled}
          onPress={disabled ? undefined : onPress}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel ?? title}
          accessibilityHint={accessibilityHint}
          accessibilityState={{
            disabled: Boolean(disabled),
            selected: Boolean(selected),
          }}
          style={({ pressed }) => [
            pressed && !disabled && { backgroundColor: theme.colors.base200 },
            disabled && styles.disabled,
          ]}
        >
          {content}
        </Pressable>
      ) : (
        <View testID={testID} accessibilityLabel={accessibilityLabel}>
          {content}
        </View>
      )}
      {divider ? <Divider /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  body: {
    flex: 1,
    justifyContent: 'center',
  },
  slot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
