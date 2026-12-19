import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export interface IconOption {
  /** Unique icon key. */
  value: string;
  /** Accessible label for the icon option. */
  label: string;
  /** Icon node or render function receiving resolved color and size. */
  icon: ReactNode | ((props: { color: string; size: number }) => ReactNode);
}

export interface IconPickerProps {
  /** Available icon options. */
  options: readonly IconOption[];
  /** Selected icon value. */
  value?: string;
  /** Called when an icon option is pressed. */
  onChange?: (value: string) => void;
  /** Optional section label. */
  label?: string;
  /** Disables selection. */
  disabled?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function IconPicker({
  options,
  value,
  onChange,
  label,
  disabled = false,
  style,
  testID,
}: IconPickerProps) {
  const { theme } = useTheme();

  return (
    <View testID={testID} style={[styles.container, { gap: theme.spacing.sm }, style]}>
      {label ? (
        <Typography variant="label" weight="medium" color="baseContent">
          {label}
        </Typography>
      ) : null}

      <View
        accessibilityRole="radiogroup"
        style={[styles.grid, { gap: theme.spacing.sm }]}
      >
        {options.map((option) => {
          const selected = value === option.value;
          const iconColor = selected ? theme.colors.primaryContent : theme.colors.baseContent;
          const renderedIcon =
            typeof option.icon === 'function'
              ? option.icon({ color: iconColor, size: 20 })
              : typeof option.icon === 'string'
                ? (
                    <Typography variant="body" style={{ color: iconColor }}>
                      {option.icon}
                    </Typography>
                  )
                : option.icon;

          return (
            <Pressable
              key={option.value}
              testID={testID ? `${testID}-icon-${option.value}` : undefined}
              disabled={disabled}
              onPress={disabled ? undefined : () => onChange?.(option.value)}
              accessibilityRole="radio"
              accessibilityLabel={option.label}
              accessibilityState={{ selected, disabled }}
              style={({ pressed }) => [
                styles.tile,
                {
                  minWidth: theme.metrics.minTouchTarget,
                  minHeight: theme.metrics.minTouchTarget,
                  borderRadius: theme.radii.btn,
                  borderWidth: selected ? 2 : 1,
                  borderColor: selected ? theme.colors.primary : theme.colors.base300,
                  backgroundColor: selected
                    ? theme.colors.primary
                    : pressed && !disabled
                      ? theme.colors.base200
                      : theme.colors.base100,
                  opacity: disabled ? 0.45 : 1,
                },
              ]}
            >
              {renderedIcon}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
