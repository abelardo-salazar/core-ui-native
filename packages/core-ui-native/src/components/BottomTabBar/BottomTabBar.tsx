import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export type BottomTabBarBadgeTone =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'info'
  | 'success'
  | 'warning'
  | 'error';

export interface BottomTabBarItem {
  /** Unique tab key. */
  key: string;
  /** Tab label. */
  label: string;
  /** Default icon. */
  icon?: ReactNode;
  /** Optional icon when active. */
  activeIcon?: ReactNode;
  /** Optional badge count or short text. */
  badge?: string | number;
  /** Numeric badge count; values `<= 0` are hidden and values `> 99` display as `99+`. */
  badgeCount?: number;
  /** Semantic tone for the badge. Defaults to `'error'`. */
  badgeTone?: BottomTabBarBadgeTone;
  /** Accessible description for the badge, integrated into `accessibilityLabel`. */
  badgeSrLabel?: string;
  /** Disables interaction for this tab. */
  disabled?: boolean;
  /** Optional accessibility label override. */
  accessibilityLabel?: string;
  /** Optional test identifier. */
  testID?: string;
}

export interface BottomTabBarProps {
  /** Navigation tab items. */
  items: readonly BottomTabBarItem[];
  /** Currently active tab key. */
  activeKey: string;
  /** Called when a tab is pressed. */
  onSelect: (key: string) => void;
  /** Applies bottom safe-area inset padding. Defaults to `true`. */
  safeAreaBottom?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function BottomTabBar({
  items,
  activeKey,
  onSelect,
  safeAreaBottom = true,
  style,
  testID,
}: BottomTabBarProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      testID={testID}
      accessibilityRole="tablist"
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.base100,
          borderTopColor: theme.colors.base300,
          paddingBottom: safeAreaBottom ? insets.bottom : 0,
        },
        style,
      ]}
    >
      {items.map((item) => {
        const selected = item.key === activeKey;
        const isDisabled = Boolean(item.disabled);
        const iconNode = selected && item.activeIcon ? item.activeIcon : item.icon;
        const badgeText =
          item.badgeCount !== undefined
            ? item.badgeCount > 0
              ? item.badgeCount > 99
                ? '99+'
                : String(item.badgeCount)
              : undefined
            : item.badge !== undefined
              ? String(item.badge)
              : undefined;
        const badgeToneColors = {
          default: { bg: theme.colors.neutral, fg: 'neutralContent' as const },
          primary: { bg: theme.colors.primary, fg: 'primaryContent' as const },
          secondary: { bg: theme.colors.secondary, fg: 'secondaryContent' as const },
          info: { bg: theme.colors.info, fg: 'infoContent' as const },
          success: { bg: theme.colors.success, fg: 'successContent' as const },
          warning: { bg: theme.colors.warning, fg: 'warningContent' as const },
          error: { bg: theme.colors.errorFocus, fg: 'errorFocusContent' as const },
        }[item.badgeTone ?? 'error'];
        const computedAccessibilityLabel =
          item.accessibilityLabel ??
          (badgeText !== undefined
            ? `${item.label}, ${item.badgeSrLabel ?? badgeText}`
            : item.label);

        return (
          <Pressable
            key={item.key}
            testID={item.testID}
            disabled={isDisabled}
            onPress={isDisabled ? undefined : () => onSelect(item.key)}
            accessibilityRole="tab"
            accessibilityLabel={computedAccessibilityLabel}
            accessibilityState={{ selected, disabled: isDisabled }}
            style={({ pressed }) => [
              styles.item,
              {
                minHeight: Math.max(56, theme.metrics.minTouchTarget),
                paddingVertical: theme.spacing.xs,
                paddingHorizontal: theme.spacing.xs,
                backgroundColor: pressed && !isDisabled ? theme.colors.base200 : 'transparent',
              },
              isDisabled && styles.disabled,
            ]}
          >
            <View style={styles.iconWrapper}>
              {iconNode}
              {badgeText !== undefined ? (
                <View
                  testID={item.testID ? `${item.testID}-badge` : undefined}
                  accessibilityElementsHidden
                  importantForAccessibility="no-hide-descendants"
                  style={[
                    styles.badge,
                    {
                      backgroundColor: badgeToneColors.bg,
                      borderRadius: theme.radii.pill,
                    },
                  ]}
                >
                  <Typography variant="caption" weight="bold" color={badgeToneColors.fg}>
                    {badgeText}
                  </Typography>
                </View>
              ) : null}
            </View>

            <Typography
              variant="caption"
              weight={selected ? 'bold' : 'medium'}
              color={selected ? 'primary' : 'baseContent'}
              numberOfLines={1}
            >
              {item.label}
            </Typography>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  iconWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -12,
    minWidth: 16,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.45,
  },
});
