import React, { useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export interface SwitchFieldProps {
  /** Primary label rendered beside the switch. */
  label: string;
  /** Optional supporting description. */
  description?: string;
  /** Validation error message. */
  errorText?: string;
  /** Controlled checked state. */
  checked?: boolean;
  /** Initial checked state for uncontrolled usage. */
  defaultChecked?: boolean;
  /** Disables interaction. */
  disabled?: boolean;
  /** Callback invoked when switch state toggles. */
  onCheckedChange?: (checked: boolean) => void;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

export function SwitchField({
  label,
  description,
  errorText,
  checked,
  defaultChecked = false,
  disabled = false,
  onCheckedChange,
  style,
  testID,
}: SwitchFieldProps) {
  const { theme } = useTheme();
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;

  const handlePress = () => {
    if (disabled) {
      return;
    }
    const next = !isChecked;
    if (!isControlled) {
      setInternalChecked(next);
    }
    onCheckedChange?.(next);
  };

  return (
    <View style={[styles.container, { gap: theme.spacing.xs }, style]}>
      <Pressable
        testID={testID}
        onPress={disabled ? undefined : handlePress}
        disabled={disabled}
        accessibilityRole="switch"
        accessibilityLabel={description ? `${label}. ${description}` : label}
        accessibilityState={{ checked: isChecked, disabled }}
        style={({ pressed }) => [
          styles.row,
          { minHeight: theme.metrics.minTouchTarget, gap: theme.spacing.md },
          pressed && !disabled && styles.pressed,
          disabled && styles.disabled,
        ]}
      >
        <View style={styles.textColumn}>
          <Typography variant="body" color="baseContent">
            {label}
          </Typography>
          {description ? (
            <Typography variant="caption" color="baseContent" style={styles.description}>
              {description}
            </Typography>
          ) : null}
        </View>

        <View
          style={[
            styles.track,
            {
              borderRadius: theme.radii.pill,
              backgroundColor: isChecked ? theme.colors.primary : theme.colors.base300,
              justifyContent: isChecked ? 'flex-end' : 'flex-start',
            },
          ]}
        >
          <View
            style={[
              styles.thumb,
              {
                borderRadius: theme.radii.pill,
                backgroundColor: isChecked ? theme.colors.primaryContent : theme.colors.base100,
              },
            ]}
          />
        </View>
      </Pressable>

      {errorText ? (
        <Typography
          variant="caption"
          color="errorFocus"
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {errorText}
        </Typography>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textColumn: {
    flex: 1,
  },
  description: {
    opacity: 0.75,
  },
  track: {
    width: 48,
    height: 28,
    padding: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumb: {
    width: 22,
    height: 22,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
});
