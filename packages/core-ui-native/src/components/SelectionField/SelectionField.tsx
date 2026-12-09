import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';
import { FieldContainer } from '../_internal/FieldContainer';

export interface SelectionFieldProps {
  /** Field label rendered above the trigger. */
  label?: string;
  /** Currently selected display value. */
  value?: string;
  /** Placeholder shown when `value` is empty. Defaults to `'Seleccionar...'`. */
  placeholder?: string;
  /** Supporting helper text rendered below when there is no error. */
  helperText?: string;
  /** Validation error message. */
  errorText?: string;
  /** Marks the field as required. */
  required?: boolean;
  /** Optional leading icon slot. */
  leftIcon?: React.ReactNode;
  /** Optional trailing icon slot; defaults to a chevron indicator. */
  rightIcon?: React.ReactNode;
  /** Shows a loading indicator and disables interaction. */
  loading?: boolean;
  /** Disables press interaction. */
  disabled?: boolean;
  /** Press handler to open a picker, sheet, or modal. */
  onPress?: () => void;
  /** Optional accessibility hint. */
  accessibilityHint?: string;
  /** Optional outer container style. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

export function SelectionField({
  label,
  value,
  placeholder = 'Seleccionar...',
  helperText,
  errorText,
  required = false,
  leftIcon,
  rightIcon,
  loading = false,
  disabled = false,
  onPress,
  accessibilityHint,
  containerStyle,
  testID,
}: SelectionFieldProps) {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;
  const hasValue = Boolean(value);

  return (
    <FieldContainer
      label={label}
      required={required}
      helperText={helperText}
      errorText={errorText}
      disabled={isDisabled}
      style={containerStyle}
    >
      <Pressable
        testID={testID}
        onPress={isDisabled ? undefined : onPress}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityLabel={
          label ? `${label}: ${value ?? placeholder}` : (value ?? placeholder)
        }
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        style={({ pressed }) => [
          styles.trigger,
          {
            minHeight: theme.metrics.minTouchTarget,
            borderRadius: theme.radii.btn,
            borderColor: errorText ? theme.colors.errorFocus : theme.colors.base300,
            borderWidth: errorText ? 1.5 : 1,
            backgroundColor: isDisabled
              ? theme.colors.base200
              : pressed
                ? theme.colors.base200
                : theme.colors.base100,
            paddingHorizontal: theme.spacing.md,
            gap: theme.spacing.xs,
          },
          isDisabled && styles.disabled,
        ]}
      >
        {leftIcon ? <View style={styles.iconSlot}>{leftIcon}</View> : null}

        <Typography
          variant="body"
          color="baseContent"
          numberOfLines={1}
          style={[styles.valueText, !hasValue && styles.placeholder]}
        >
          {value ?? placeholder}
        </Typography>

        {loading ? (
          <ActivityIndicator size="small" color={theme.colors.primary} />
        ) : rightIcon ? (
          <View style={styles.iconSlot}>{rightIcon}</View>
        ) : (
          <Typography
            variant="bodySm"
            color="baseContent"
            accessibilityElementsHidden
            importantForAccessibility="no"
            style={styles.chevron}
          >
            ▾
          </Typography>
        )}
      </Pressable>
    </FieldContainer>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  valueText: {
    flex: 1,
  },
  placeholder: {
    opacity: 0.6,
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevron: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.5,
  },
});
