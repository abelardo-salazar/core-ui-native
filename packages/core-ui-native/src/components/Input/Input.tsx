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
export type InputSize = 'sm' | 'md';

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
  /** Compact or standard visual density while keeping >= 44pt touch target. Defaults to `'md'`. */
  size?: InputSize;
  /** Uses tabular-nums font variant for aligned numeric values. */
  tabularNums?: boolean;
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
    size = 'md',
    tabularNums = false,
    disabled = false,
    leftAddon,
    rightAddon,
    containerStyle,
    style,
    editable,
    placeholderTextColor,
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
            paddingHorizontal: size === 'sm' ? theme.spacing.sm : theme.spacing.md,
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
            size === 'sm' && styles.inputSm,
            {
              fontFamily: theme.typography.fontFamily.regular,
              fontSize:
                size === 'sm'
                  ? theme.typography.scale.bodySm.fontSize
                  : theme.typography.scale.body.fontSize,
              color: theme.colors.baseContent,
              fontVariant: tabularNums ? ['tabular-nums'] : undefined,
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
  inputSm: {
    paddingVertical: 6,
  },
  addon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
});
