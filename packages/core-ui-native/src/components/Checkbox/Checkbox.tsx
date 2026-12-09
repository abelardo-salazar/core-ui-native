import React, { useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export interface CheckboxProps {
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
  /** Accessible label for standalone Checkbox. */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

const BOX_SIZE = 22;

export function Checkbox({
  checked,
  defaultChecked = false,
  indeterminate = false,
  disabled = false,
  onCheckedChange,
  accessibilityLabel,
  style,
  testID,
}: CheckboxProps) {
  const { theme } = useTheme();
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;
  const isActive = isChecked || indeterminate;

  const hitSlop = getMinTouchHitSlop(BOX_SIZE, BOX_SIZE, theme.metrics.minTouchTarget);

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
    <Pressable
      testID={testID}
      onPress={disabled ? undefined : handlePress}
      disabled={disabled}
      hitSlop={hitSlop}
      accessibilityRole="checkbox"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{
        checked: indeterminate ? 'mixed' : isChecked,
        disabled,
      }}
      style={({ pressed }) => [
        styles.box,
        {
          borderRadius: theme.radii.sm,
          borderColor: isActive ? theme.colors.primary : theme.colors.base300,
          backgroundColor: isActive ? theme.colors.primary : theme.colors.base100,
        },
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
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
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    width: BOX_SIZE,
    height: BOX_SIZE,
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
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
});
