import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';
import { Typography } from '../Typography';

export type StatCardSize = 'sm' | 'md';
export type StatCardTone =
  'default' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
export type StatCardDeltaTone = 'neutral' | 'success' | 'warning' | 'error' | 'info';

export interface StatCardProps {
  /** Metric label. */
  label: string;
  /** Primary KPI value. */
  value: string | number;
  /** Optional delta or trend text (e.g. `'+12%'`). */
  delta?: string;
  /** Semantic tone for the delta pill. Defaults to `'neutral'`. */
  deltaTone?: StatCardDeltaTone;
  /** Optional leading or trailing icon. */
  icon?: ReactNode;
  /** Optional auxiliary hint text shown below the value. */
  hint?: string;
  /** Uses tabular numerals for the KPI value. Defaults to `true`. */
  tabular?: boolean;
  /** Card density preset. Defaults to `'md'`. */
  size?: StatCardSize;
  /** Accent border tone. Defaults to `'default'`. */
  tone?: StatCardTone;
  /** Optional press handler; makes the card interactive. */
  onPress?: () => void;
  /** Accessibility label override. */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function StatCard({
  label,
  value,
  delta,
  deltaTone = 'neutral',
  icon,
  hint,
  tabular = true,
  size = 'md',
  tone = 'default',
  onPress,
  accessibilityLabel,
  style,
  testID,
}: StatCardProps) {
  const { theme } = useTheme();
  const isSmall = size === 'sm';
  const accentColor = tone === 'default' ? theme.colors.base300 : theme.colors[tone];

  const deltaBgKey: keyof CoreUIColors = deltaTone === 'error' ? 'errorFocus' : deltaTone;
  const deltaFgKey: keyof CoreUIColors =
    deltaTone === 'error' ? 'errorFocusContent' : `${deltaTone}Content`;

  const content = (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.base200,
          borderRadius: theme.radii.box,
          borderColor: theme.colors.base300,
          borderLeftColor: accentColor,
          borderLeftWidth: tone === 'default' ? 1 : 4,
          padding: isSmall ? theme.spacing.md : theme.spacing.lg,
          gap: isSmall ? theme.spacing.xs : theme.spacing.sm,
        },
        !onPress && style,
      ]}
    >
      <View style={styles.headerRow}>
        <Typography
          variant={isSmall ? 'caption' : 'bodySm'}
          color="baseContentMuted"
          numberOfLines={1}
          style={styles.label}
        >
          {label}
        </Typography>
        {icon ? <View style={styles.iconSlot}>{icon}</View> : null}
      </View>

      <View style={styles.valueRow}>
        <Typography
          variant={isSmall ? 'h3' : 'h2'}
          weight="bold"
          color="baseContent"
          tabularNums={tabular}
          numberOfLines={1}
          style={styles.value}
        >
          {String(value)}
        </Typography>

        {delta ? (
          <View
            style={[
              styles.deltaPill,
              {
                backgroundColor: theme.colors[deltaBgKey],
                borderRadius: theme.radii.pill,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: 2,
              },
            ]}
          >
            <Typography variant="caption" weight="bold" color={deltaFgKey} tabularNums>
              {delta}
            </Typography>
          </View>
        ) : null}
      </View>

      {hint ? (
        <Typography variant="caption" color="baseContentMuted">
          {hint}
        </Typography>
      ) : null}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        testID={testID}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? `${label}: ${value}${delta ? `, ${delta}` : ''}`}
        style={({ pressed }) => [
          { minHeight: theme.metrics.minTouchTarget },
          pressed && styles.pressed,
          style,
        ]}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <View
      testID={testID}
      accessibilityLabel={accessibilityLabel ?? `${label}: ${value}${delta ? `, ${delta}` : ''}`}
    >
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  label: {
    flex: 1,
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  value: {
    flexShrink: 1,
  },
  deltaPill: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
});
