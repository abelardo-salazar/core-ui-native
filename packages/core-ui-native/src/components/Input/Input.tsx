import React, { forwardRef, useState } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { FieldContainer } from '../_internal/FieldContainer';

export type InputStatus = 'default' | 'error' | 'success';

export interface InputProps extends TextInputProps {
  /** Field label rendered above the input. */
  label?: string;
  /** Supporting helper text rendered below when there is no error. */
  helperText?: string;
  /** Validation error message; sets error state automatically. */
  errorText?: string;
  /** Marks the field as required. */
  required?: boolean;
  /** Visual status override. */
  status?: InputStatus;
  /** Disables editing and dims the input. */
  disabled?: boolean;
  /** Optional leading element inside the input box. */
  leftAddon?: React.ReactNode;
  /** Optional trailing element inside the input box. */
  rightAddon?: React.ReactNode;
  /** Optional outer container style. */
  containerStyle?: StyleProp<ViewStyle>;
}

export const Input = forwardRef<TextInput, InputProps>(function Input(
  {
    label,
    helperText,
    errorText,
    required = false,
    status = 'default',
    disabled = false,
    leftAddon,
    rightAddon,
    containerStyle,
    style,
    editable,
    allowFontScaling = true,
    accessibilityLabel,
    accessibilityState,
    onFocus,
    onBlur,
    ...rest
  },
  ref,
) {
  const { theme } = useTheme();
  const [focused, setFocused] = useState(false);

  const isDisabled = disabled || editable === false;
  const resolvedStatus: InputStatus = errorText ? 'error' : status;

  const borderColor =
    resolvedStatus === 'error'
      ? theme.colors.errorFocus
      : resolvedStatus === 'success'
        ? theme.colors.success
        : focused
          ? theme.colors.primary
          : theme.colors.base300;

  return (
    <FieldContainer
      label={label}
      required={required}
      helperText={helperText}
      errorText={errorText}
      disabled={isDisabled}
      style={containerStyle}
    >
      <View
        style={[
          styles.wrapper,
          {
            minHeight: theme.metrics.minTouchTarget,
            borderRadius: theme.radii.btn,
            borderColor,
            borderWidth: focused || resolvedStatus === 'error' ? 1.5 : 1,
            backgroundColor: isDisabled ? theme.colors.base200 : theme.colors.base100,
            paddingHorizontal: theme.spacing.md,
            gap: theme.spacing.xs,
          },
          isDisabled && styles.disabled,
        ]}
      >
        {leftAddon ? <View style={styles.addon}>{leftAddon}</View> : null}

        <TextInput
          ref={ref}
          editable={!isDisabled}
          allowFontScaling={allowFontScaling}
          placeholderTextColor={theme.colors.baseContent}
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityState={{
            ...accessibilityState,
            disabled: isDisabled,
          }}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[
            styles.input,
            {
              fontFamily: theme.typography.fontFamily.regular,
              fontSize: theme.typography.scale.body.fontSize,
              color: theme.colors.baseContent,
            },
            style,
          ]}
          {...rest}
        />

        {rightAddon ? <View style={styles.addon}>{rightAddon}</View> : null}
      </View>
    </FieldContainer>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  input: {
    flex: 1,
    paddingVertical: 8,
  },
  addon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
});
