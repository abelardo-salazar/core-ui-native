import React, { useState, type ReactNode } from 'react';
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

export type TabsVariant = 'underline' | 'pill';

export interface TabItem {
  /** Unique tab key. */
  value: string;
  /** Tab label. */
  label: string;
  /** Optional badge count or short text. */
  badge?: string | number;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Disables interaction for this tab. */
  disabled?: boolean;
  /** Optional test identifier. */
  testID?: string;
}

export interface TabsProps {
  /** Tab definitions. */
  items: readonly TabItem[];
  /** Controlled active tab value. */
  value?: string;
  /** Initial active tab value for uncontrolled mode. */
  defaultValue?: string;
  /** Called when the active tab changes. */
  onValueChange?: (value: string) => void;
  /** Visual style variant. Defaults to `'underline'`. */
  variant?: TabsVariant;
  /** Enables horizontal scrolling for many tabs. Defaults to `false`. */
  scrollable?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export interface TabPanelProps {
  /** Tab value that this panel belongs to. */
  value: string;
  /** Currently active tab value. */
  activeValue: string;
  /** Panel content. */
  children: ReactNode;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  variant = 'underline',
  scrollable = false,
  style,
  testID,
}: TabsProps) {
  const { theme } = useTheme();
  const [internalValue, setInternalValue] = useState<string | undefined>(
    defaultValue ?? items[0]?.value,
  );

  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;

  const handleSelect = (item: TabItem) => {
    if (item.disabled) {
      return;
    }
    if (!isControlled) {
      setInternalValue(item.value);
    }
    onValueChange?.(item.value);
  };

  const tabList = (
    <View
      testID={testID}
      accessibilityRole="tablist"
      style={[
        styles.tabList,
        !scrollable && styles.tabListFullWidth,
        variant === 'underline'
          ? { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.colors.base300 }
          : {
              backgroundColor: theme.colors.base200,
              borderRadius: theme.radii.btn,
              padding: theme.spacing.xs,
              gap: theme.spacing.xs,
            },
        style,
      ]}
    >
      {items.map((item) => {
        const selected = item.value === activeValue;
        const isDisabled = Boolean(item.disabled);
        const isPill = variant === 'pill';

        return (
          <Pressable
            key={item.value}
            testID={item.testID}
            disabled={isDisabled}
            onPress={isDisabled ? undefined : () => handleSelect(item)}
            accessibilityRole="tab"
            accessibilityLabel={item.label}
            accessibilityState={{ selected, disabled: isDisabled }}
            style={({ pressed }) => [
              styles.tab,
              !scrollable && styles.tabFlex,
              {
                minHeight: theme.metrics.minTouchTarget,
                paddingHorizontal: theme.spacing.md,
                gap: theme.spacing.xs,
              },
              isPill
                ? {
                    borderRadius: theme.radii.btn,
                    backgroundColor: selected
                      ? theme.colors.primary
                      : pressed && !isDisabled
                        ? theme.colors.base300
                        : 'transparent',
                  }
                : {
                    borderBottomWidth: 2,
                    borderBottomColor: selected ? theme.colors.primary : 'transparent',
                    backgroundColor: pressed && !isDisabled ? theme.colors.base200 : 'transparent',
                  },
              isDisabled && styles.disabled,
            ]}
          >
            {item.icon ? <View style={styles.iconSlot}>{item.icon}</View> : null}

            <Typography
              variant="label"
              weight={selected ? 'bold' : 'medium'}
              color={isPill && selected ? 'primaryContent' : selected ? 'primary' : 'baseContent'}
              numberOfLines={1}
            >
              {item.label}
            </Typography>

            {item.badge !== undefined ? (
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      isPill && selected ? theme.colors.primaryContent : theme.colors.base300,
                    borderRadius: theme.radii.pill,
                  },
                ]}
              >
                <Typography
                  variant="caption"
                  weight="bold"
                  color={isPill && selected ? 'primary' : 'baseContent'}
                >
                  {String(item.badge)}
                </Typography>
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );

  if (scrollable) {
    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {tabList}
      </ScrollView>
    );
  }

  return tabList;
}

export type SegmentedTabsProps = Omit<TabsProps, 'variant' | 'scrollable'>;

/** Full-width pill-style segmented tabs distributing space equally (`flex: 1`) with >= 44pt touch targets. */
export function SegmentedTabs(props: SegmentedTabsProps) {
  return <Tabs {...props} variant="pill" scrollable={false} />;
}

export function TabPanel({ value, activeValue, children, style, testID }: TabPanelProps) {
  if (value !== activeValue) {
    return null;
  }

  return (
    <View testID={testID} style={style}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  tabList: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabListFullWidth: {
    width: '100%',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabFlex: {
    flex: 1,
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    minWidth: 20,
    paddingHorizontal: 6,
    paddingVertical: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.45,
  },
});
