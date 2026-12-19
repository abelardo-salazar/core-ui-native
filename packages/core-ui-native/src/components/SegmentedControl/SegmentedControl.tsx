import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export type SegmentedControlSize = 'sm' | 'md';

export interface SegmentedControlOption<T extends string = string> {
  /** Unique option value. */
  value: T;
  /** Visible segment label. */
  label: string;
  /** Disables interaction for this segment. */
  disabled?: boolean;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Accessibility label override. */
  accessibilityLabel?: string;
  /** Optional test identifier. */
  testID?: string;
}

export interface SegmentedControlProps<T extends string = string> {
  /** Available segments. */
  options: readonly SegmentedControlOption<T>[];
  /** Currently selected value. */
  value: T;
  /** Called when the user selects a different segment. */
  onValueChange: (value: T) => void;
  /** Visual density preset. Defaults to `'md'`. */
  size?: SegmentedControlSize;
  /** Expands segments equally to fill container width. Defaults to `true`. */
  fullWidth?: boolean;
  /** Disables all segments. */
  disabled?: boolean;
  /** Accessibility label for the tablist container. */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function SegmentedControl<T extends string = string>({
  options,
  value,
  onValueChange,
  size = 'md',
  fullWidth = true,
  disabled = false,
  accessibilityLabel,
  style,
  testID,
}: SegmentedControlProps<T>) {
  const { theme } = useTheme();
  const isSmall = size === 'sm';

  return (
    <View
      testID={testID}
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.track,
        {
          backgroundColor: theme.colors.base200,
          borderColor: theme.colors.base300,
          borderRadius: theme.radii.btn,
          padding: 2,
          gap: 2,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        disabled && styles.disabled,
        style,
      ]}
    >
      {options.map((option) => {
        const selected = option.value === value;
        const isDisabled = disabled || Boolean(option.disabled);

        return (
          <Pressable
            key={option.value}
            testID={option.testID ?? (testID ? `${testID}-option-${option.value}` : undefined)}
            disabled={isDisabled}
            onPress={isDisabled ? undefined : () => onValueChange(option.value)}
            accessibilityRole="tab"
            accessibilityLabel={option.accessibilityLabel ?? option.label}
            accessibilityState={{ selected, disabled: isDisabled }}
            style={({ pressed }) => [
              styles.segment,
              fullWidth && styles.segmentFull,
              {
                minHeight: theme.metrics.minTouchTarget,
                borderRadius: Math.max(theme.radii.btn - 2, theme.radii.sm),
                paddingHorizontal: isSmall ? theme.spacing.sm : theme.spacing.md,
                backgroundColor: selected
                  ? theme.colors.primary
                  : pressed && !isDisabled
                    ? theme.colors.base300
                    : 'transparent',
                gap: theme.spacing.xs,
              },
              isDisabled && styles.disabled,
            ]}
          >
            {option.icon ? <View style={styles.iconSlot}>{option.icon}</View> : null}
            <Typography
              variant={isSmall ? 'caption' : 'label'}
              weight={selected ? 'bold' : 'medium'}
              color={selected ? 'primaryContent' : 'baseContent'}
              numberOfLines={1}
            >
              {option.label}
            </Typography>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  segment: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentFull: {
    flex: 1,
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
