import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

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

        return (
          <Pressable
            key={item.key}
            testID={item.testID}
            disabled={isDisabled}
            onPress={isDisabled ? undefined : () => onSelect(item.key)}
            accessibilityRole="tab"
            accessibilityLabel={item.accessibilityLabel ?? item.label}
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
              {item.badge !== undefined ? (
                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor: theme.colors.errorFocus,
                      borderRadius: theme.radii.pill,
                    },
                  ]}
                >
                  <Typography variant="caption" weight="bold" color="errorFocusContent">
                    {String(item.badge)}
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
