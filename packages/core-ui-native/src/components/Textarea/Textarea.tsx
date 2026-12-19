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
import { Typography } from '../Typography';
import { FieldContainer } from '../_internal/FieldContainer';
import type { InputStatus } from '../Input';

export interface TextareaProps extends TextInputProps {
  /** Field label rendered above the textarea. */
  label?: string;
  /** Supporting helper text rendered below when there is no error. */
  helperText?: string;
  /** Validation error message; sets error state automatically. */
  errorText?: string;
  /** Marks the field as required. */
  required?: boolean;
  /** Visual status override. */
  status?: InputStatus;
  /** Disables editing and dims the textarea. */
  disabled?: boolean;
  /** Minimum height in points. Defaults to `104`. */
  minHeight?: number;
  /** Shows a character counter when `maxLength` is set. */
  showCount?: boolean;
  /** Optional outer container style. */
  containerStyle?: StyleProp<ViewStyle>;
}

export const Textarea = forwardRef<TextInput, TextareaProps>(function Textarea(
  {
    label,
    helperText,
    errorText,
    required = false,
    status = 'default',
    disabled = false,
    minHeight = 104,
    showCount = false,
    maxLength,
    value,
    defaultValue,
    containerStyle,
    style,
    editable,
    placeholderTextColor,
    numberOfLines = 4,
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
  const currentLength = (value ?? defaultValue ?? '').length;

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
            minHeight,
            borderRadius: theme.radii.btn,
            borderColor,
            borderWidth: focused || resolvedStatus === 'error' ? 1.5 : 1,
            backgroundColor: isDisabled ? theme.colors.base200 : theme.colors.base100,
            padding: theme.spacing.md,
          },
          isDisabled && styles.disabled,
        ]}
      >
        <TextInput
          ref={ref}
          multiline
          numberOfLines={numberOfLines}
          textAlignVertical="top"
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          editable={!isDisabled}
          allowFontScaling={allowFontScaling}
          placeholderTextColor={placeholderTextColor ?? theme.colors.baseContentMuted}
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
              minHeight: minHeight - theme.spacing.lg,
              fontFamily: theme.typography.fontFamily.regular,
              fontSize: theme.typography.scale.body.fontSize,
              lineHeight: theme.typography.scale.body.lineHeight,
              color: theme.colors.baseContent,
            },
            style,
          ]}
          {...rest}
        />
      </View>

      {showCount && maxLength !== undefined ? (
        <Typography variant="caption" color="baseContent" align="right" style={styles.counter}>
          {currentLength}/{maxLength}
        </Typography>
      ) : null}
    </FieldContainer>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  input: {
    width: '100%',
  },
  disabled: {
    opacity: 0.6,
  },
  counter: {
    opacity: 0.75,
  },
});
