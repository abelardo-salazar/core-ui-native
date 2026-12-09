import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export interface QuantityStepperProps {
  /** Current numeric value. */
  value: number;
  /** Callback invoked with the clamped next value. */
  onValueChange: (next: number) => void;
  /** Minimum allowed value. Defaults to `0`. */
  min?: number;
  /** Maximum allowed value. Defaults to `99`. */
  max?: number;
  /** Increment/decrement step. Defaults to `1`. */
  step?: number;
  /** Disables both stepper buttons. */
  disabled?: boolean;
  /** Optional accessible label for the adjustable control. */
  label?: string;
  /** Accessible label for the decrement button. Defaults to `'Disminuir cantidad'`. */
  decrementLabel?: string;
  /** Accessible label for the increment button. Defaults to `'Aumentar cantidad'`. */
  incrementLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

export function QuantityStepper({
  value,
  onValueChange,
  min = 0,
  max = 99,
  step = 1,
  disabled = false,
  label = 'Cantidad',
  decrementLabel = 'Disminuir cantidad',
  incrementLabel = 'Aumentar cantidad',
  style,
  testID,
}: QuantityStepperProps) {
  const { theme } = useTheme();
  const canDecrement = !disabled && value > min;
  const canIncrement = !disabled && value < max;

  const handleDecrement = () => {
    if (!canDecrement) {
      return;
    }
    onValueChange(Math.max(min, value - step));
  };

  const handleIncrement = () => {
    if (!canIncrement) {
      return;
    }
    onValueChange(Math.min(max, value + step));
  };

  return (
    <View
      testID={testID}
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ min, max, now: value }}
      style={[
        styles.container,
        {
          borderRadius: theme.radii.btn,
          borderColor: theme.colors.base300,
          backgroundColor: theme.colors.base100,
        },
        disabled && styles.disabled,
        style,
      ]}
    >
      <Pressable
        onPress={handleDecrement}
        disabled={!canDecrement}
        accessibilityRole="button"
        accessibilityLabel={decrementLabel}
        accessibilityState={{ disabled: !canDecrement }}
        style={({ pressed }) => [
          styles.button,
          {
            minWidth: theme.metrics.minTouchTarget,
            minHeight: theme.metrics.minTouchTarget,
            borderRightWidth: StyleSheet.hairlineWidth,
            borderRightColor: theme.colors.base300,
            backgroundColor: pressed && canDecrement ? theme.colors.base200 : 'transparent',
          },
          !canDecrement && styles.buttonDisabled,
        ]}
      >
        <Typography variant="h4" weight="bold" color="baseContent">
          −
        </Typography>
      </Pressable>

      <View style={[styles.valueBox, { paddingHorizontal: theme.spacing.md }]}>
        <Typography variant="label" weight="bold" color="baseContent">
          {value}
        </Typography>
      </View>

      <Pressable
        onPress={handleIncrement}
        disabled={!canIncrement}
        accessibilityRole="button"
        accessibilityLabel={incrementLabel}
        accessibilityState={{ disabled: !canIncrement }}
        style={({ pressed }) => [
          styles.button,
          {
            minWidth: theme.metrics.minTouchTarget,
            minHeight: theme.metrics.minTouchTarget,
            borderLeftWidth: StyleSheet.hairlineWidth,
            borderLeftColor: theme.colors.base300,
            backgroundColor: pressed && canIncrement ? theme.colors.base200 : 'transparent',
          },
          !canIncrement && styles.buttonDisabled,
        ]}
      >
        <Typography variant="h4" weight="bold" color="baseContent">
          +
        </Typography>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    overflow: 'hidden',
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  valueBox: {
    minWidth: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
});
