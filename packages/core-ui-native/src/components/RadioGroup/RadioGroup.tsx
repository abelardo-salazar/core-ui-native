import React, { createContext, useContext, useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';
import { FieldContainer } from '../_internal/FieldContainer';

export interface RadioGroupProps {
  /** Controlled selected value. */
  value?: string;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: string;
  /** Callback invoked when selected value changes. */
  onValueChange?: (value: string) => void;
  /** Layout direction. Defaults to `'vertical'`. */
  orientation?: 'vertical' | 'horizontal';
  /** Optional group label. */
  label?: string;
  /** Supporting helper text. */
  helperText?: string;
  /** Validation error message. */
  errorText?: string;
  /** Marks the group as required. */
  required?: boolean;
  /** Disables all radio items in the group. */
  disabled?: boolean;
  /** RadioItem children. */
  children: React.ReactNode;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

interface RadioGroupContextValue {
  selectedValue: string | undefined;
  selectValue: (value: string) => void;
  disabled: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  orientation = 'vertical',
  label,
  helperText,
  errorText,
  required = false,
  disabled = false,
  children,
  style,
  testID,
}: RadioGroupProps) {
  const { theme } = useTheme();
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const isControlled = value !== undefined;
  const selectedValue = isControlled ? value : internalValue;

  const selectValue = (nextValue: string) => {
    if (disabled) {
      return;
    }
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  };

  return (
    <FieldContainer
      label={label}
      required={required}
      helperText={helperText}
      errorText={errorText}
      disabled={disabled}
      style={style}
    >
      <RadioGroupContext.Provider value={{ selectedValue, selectValue, disabled }}>
        <View
          testID={testID}
          accessibilityRole="radiogroup"
          style={[
            styles.group,
            orientation === 'horizontal' ? styles.horizontal : styles.vertical,
            { gap: theme.spacing.sm },
          ]}
        >
          {children}
        </View>
      </RadioGroupContext.Provider>
    </FieldContainer>
  );
}

export interface RadioItemProps {
  /** Value represented by this radio option. */
  value: string;
  /** Primary option label. */
  label: string;
  /** Optional supporting description. */
  description?: string;
  /** Disables this specific option. */
  disabled?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

export function RadioItem({
  value,
  label,
  description,
  disabled = false,
  style,
  testID,
}: RadioItemProps) {
  const { theme } = useTheme();
  const ctx = useContext(RadioGroupContext);

  if (!ctx) {
    throw new Error('RadioItem must be used within a RadioGroup.');
  }

  const isDisabled = disabled || ctx.disabled;
  const checked = ctx.selectedValue === value;

  return (
    <Pressable
      testID={testID}
      onPress={isDisabled ? undefined : () => ctx.selectValue(value)}
      disabled={isDisabled}
      accessibilityRole="radio"
      accessibilityLabel={description ? `${label}. ${description}` : label}
      accessibilityState={{ checked, disabled: isDisabled }}
      style={({ pressed }) => [
        styles.item,
        { minHeight: theme.metrics.minTouchTarget, gap: theme.spacing.md },
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      <View
        style={[
          styles.outerCircle,
          {
            borderColor: checked ? theme.colors.primary : theme.colors.base300,
            backgroundColor: theme.colors.base100,
          },
        ]}
      >
        {checked ? (
          <View style={[styles.innerDot, { backgroundColor: theme.colors.primary }]} />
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
  );
}

const styles = StyleSheet.create({
  group: {
    width: '100%',
  },
  vertical: {
    flexDirection: 'column',
  },
  horizontal: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  outerCircle: {
    width: 22,
    height: 22,
    borderRadius: 9999,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerDot: {
    width: 10,
    height: 10,
    borderRadius: 9999,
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
