import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';
import type { StatCardTone } from './StatCard';

export interface SummaryStatCardProps {
  /** Compact descriptive label (e.g. `'Total del mes'`). */
  label: string;
  /** Highlighted total or metric value rendered with tabular numerals. */
  value: string | number;
  /** Optional supporting caption or comparison below the label. */
  subtitle?: string;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Semantic accent border tone. Defaults to `'default'`. */
  tone?: StatCardTone;
  /** Optional press handler; turns the card into an accessible button. */
  onPress?: () => void;
  /** Accessibility label override. */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

/**
 * Compact highlighted summary card for displaying prominent numeric totals
 * with tabular numerals instead of compressing amounts inside a `Badge`.
 */
export function SummaryStatCard({
  label,
  value,
  subtitle,
  icon,
  tone = 'default',
  onPress,
  accessibilityLabel,
  style,
  testID,
}: SummaryStatCardProps) {
  const { theme } = useTheme();
  const accentColor = tone === 'default' ? theme.colors.base300 : theme.colors[tone];
  const a11yLabel = accessibilityLabel ?? `${label}: ${value}${subtitle ? `, ${subtitle}` : ''}`;

  const content = (
    <View
      style={[
        styles.card,
        {
          minHeight: theme.metrics.minTouchTarget,
          backgroundColor: theme.colors.base200,
          borderRadius: theme.radii.md,
          borderColor: theme.colors.base300,
          borderLeftColor: accentColor,
          borderLeftWidth: tone === 'default' ? 1 : 4,
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          gap: theme.spacing.sm,
        },
        !onPress && style,
      ]}
    >
      {icon ? <View style={styles.iconSlot}>{icon}</View> : null}

      <View style={styles.labelGroup}>
        <Typography variant="label" color="baseContent" numberOfLines={1}>
          {label}
        </Typography>
        {subtitle ? (
          <Typography variant="caption" color="baseContentMuted" numberOfLines={1}>
            {subtitle}
          </Typography>
        ) : null}
      </View>

      <Typography
        variant="h4"
        weight="bold"
        color="baseContent"
        tabularNums
        numberOfLines={1}
        style={styles.value}
      >
        {String(value)}
      </Typography>
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        testID={testID}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={a11yLabel}
        style={({ pressed }) => [pressed && styles.pressed, style]}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <View testID={testID} accessibilityLabel={a11yLabel}>
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    width: '100%',
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelGroup: {
    flex: 1,
    gap: 2,
  },
  value: {
    flexShrink: 0,
  },
  pressed: {
    opacity: 0.85,
  },
});
