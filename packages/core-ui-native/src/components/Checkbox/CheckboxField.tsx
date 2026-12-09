import React, { useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export interface CheckboxFieldProps {
  /** Primary label rendered beside the checkbox. */
  label: string;
  /** Optional supporting description. */
  description?: string;
  /** Validation error message. */
  errorText?: string;
  /** Controlled checked state. */
  checked?: boolean;
  /** Initial checked state for uncontrolled usage. */
  defaultChecked?: boolean;
  /** Indeterminate (mixed) visual and accessibility state. */
  indeterminate?: boolean;
  /** Disables interaction. */
  disabled?: boolean;
  /** Callback invoked when checked state toggles. */
  onCheckedChange?: (checked: boolean) => void;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

export function CheckboxField({
  label,
  description,
  errorText,
  checked,
  defaultChecked = false,
  indeterminate = false,
  disabled = false,
  onCheckedChange,
  style,
  testID,
}: CheckboxFieldProps) {
  const { theme } = useTheme();
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;
  const isActive = isChecked || indeterminate;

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
        accessibilityRole="checkbox"
        accessibilityLabel={description ? `${label}. ${description}` : label}
        accessibilityState={{
          checked: indeterminate ? 'mixed' : isChecked,
          disabled,
        }}
        style={({ pressed }) => [
          styles.row,
          { minHeight: theme.metrics.minTouchTarget, gap: theme.spacing.md },
          pressed && !disabled && styles.pressed,
          disabled && styles.disabled,
        ]}
      >
        <View
          style={[
            styles.box,
            {
              borderRadius: theme.radii.sm,
              borderColor: errorText
                ? theme.colors.errorFocus
                : isActive
                  ? theme.colors.primary
                  : theme.colors.base300,
              backgroundColor: isActive ? theme.colors.primary : theme.colors.base100,
            },
          ]}
        >
          {indeterminate ? (
            <View
              style={[styles.indeterminateLine, { backgroundColor: theme.colors.primaryContent }]}
            />
          ) : isChecked ? (
            <Typography
              variant="caption"
              weight="bold"
              color="primaryContent"
              style={styles.checkGlyph}
            >
              ✓
            </Typography>
          ) : null}
        </View>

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
  },
  box: {
    width: 22,
    height: 22,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  indeterminateLine: {
    width: 10,
    height: 2,
    borderRadius: 1,
  },
  checkGlyph: {
    lineHeight: 16,
  },
  textColumn: {
    flex: 1,
  },
  description: {
    opacity: 0.75,
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.5,
  },
});
