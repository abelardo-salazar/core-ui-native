import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export interface FieldContainerProps {
  /** Field label rendered above the control. */
  label?: string;
  /** Marks the field as required with a high-contrast asterisk. */
  required?: boolean;
  /** Supporting hint text shown when there is no error. */
  helperText?: string;
  /** Validation error message; overrides `helperText` when present. */
  errorText?: string;
  /** Visual disabled state for the label and helper text. */
  disabled?: boolean;
  /** Optional nativeID for accessibility association. */
  nativeID?: string;
  /** Form control element(s). */
  children: React.ReactNode;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
}

export function FieldContainer({
  label,
  required = false,
  helperText,
  errorText,
  disabled = false,
  nativeID,
  children,
  style,
}: FieldContainerProps) {
  const { theme } = useTheme();
  const hasError = Boolean(errorText);

  return (
    <View style={[styles.container, { gap: theme.spacing.xs }, style]}>
      {label ? (
        <View style={styles.labelRow}>
          <Typography
            nativeID={nativeID}
            variant="label"
            color="baseContent"
            style={disabled ? styles.disabledText : undefined}
          >
            {label}
          </Typography>
          {required ? (
            <Typography
              variant="label"
              color="errorFocus"
              accessibilityElementsHidden
              importantForAccessibility="no"
            >
              {' *'}
            </Typography>
          ) : null}
        </View>
      ) : null}

      {children}

      {hasError ? (
        <Typography
          variant="caption"
          color="errorFocus"
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {errorText}
        </Typography>
      ) : helperText ? (
        <Typography
          variant="caption"
          color="baseContent"
          style={[styles.helperText, disabled ? styles.disabledText : undefined]}
        >
          {helperText}
        </Typography>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  helperText: {
    opacity: 0.75,
  },
  disabledText: {
    opacity: 0.5,
  },
});
