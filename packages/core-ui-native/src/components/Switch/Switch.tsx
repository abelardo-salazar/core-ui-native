import React, { useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export interface SwitchProps {
  /** Controlled checked state. */
  checked?: boolean;
  /** Initial checked state for uncontrolled usage. */
  defaultChecked?: boolean;
  /** Disables interaction. */
  disabled?: boolean;
  /** Callback invoked when switch state toggles. */
  onCheckedChange?: (checked: boolean) => void;
  /** Accessible label for standalone Switch. */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

const TRACK_WIDTH = 48;
const TRACK_HEIGHT = 28;
const THUMB_SIZE = 22;

export function Switch({
  checked,
  defaultChecked = false,
  disabled = false,
  onCheckedChange,
  accessibilityLabel,
  style,
  testID,
}: SwitchProps) {
  const { theme } = useTheme();
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;

  const hitSlop = getMinTouchHitSlop(TRACK_WIDTH, TRACK_HEIGHT, theme.metrics.minTouchTarget);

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
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: isChecked, disabled }}
      style={({ pressed }) => [
        styles.track,
        {
          borderRadius: theme.radii.pill,
          backgroundColor: isChecked ? theme.colors.primary : theme.colors.base300,
          justifyContent: isChecked ? 'flex-end' : 'flex-start',
        },
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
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
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    width: TRACK_WIDTH,
    height: TRACK_HEIGHT,
    padding: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
});
