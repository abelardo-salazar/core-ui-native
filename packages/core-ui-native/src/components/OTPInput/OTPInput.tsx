import React, { useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';
import { FieldContainer } from '../_internal/FieldContainer';

export interface OTPInputProps {
  /** Number of OTP digits/characters. Defaults to `6`. */
  length?: number;
  /** Current OTP value. */
  value: string;
  /** Callback invoked whenever the code changes. */
  onChangeText: (code: string) => void;
  /** Callback invoked when `code.length === length`. */
  onComplete?: (code: string) => void;
  /** Field label rendered above the cells. */
  label?: string;
  /** Supporting helper text rendered below when there is no error. */
  helperText?: string;
  /** Validation error message. */
  errorText?: string;
  /** Marks the field as required. */
  required?: boolean;
  /** Disables input interaction. */
  disabled?: boolean;
  /** Masks entered characters. */
  secureTextEntry?: boolean;
  /** Keyboard type. Defaults to `'number-pad'`. */
  keyboardType?: 'number-pad' | 'default';
  /** Optional accessible label for the hidden input. */
  accessibilityLabel?: string;
  /** Optional container style. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

export function OTPInput({
  length = 6,
  value,
  onChangeText,
  onComplete,
  label,
  helperText,
  errorText,
  required = false,
  disabled = false,
  secureTextEntry = false,
  keyboardType = 'number-pad',
  accessibilityLabel,
  containerStyle,
  testID,
}: OTPInputProps) {
  const { theme } = useTheme();
  const inputRef = useRef<TextInput>(null);
  const [focused, setFocused] = useState(false);

  const sanitize = (raw: string): string => {
    const filtered = keyboardType === 'number-pad' ? raw.replace(/[^0-9]/g, '') : raw;
    return filtered.slice(0, length);
  };

  const handleChange = (raw: string) => {
    if (disabled) {
      return;
    }
    const next = sanitize(raw);
    onChangeText(next);
    if (next.length === length) {
      onComplete?.(next);
    }
  };

  const activeIndex = Math.min(value.length, length - 1);

  return (
    <FieldContainer
      label={label}
      required={required}
      helperText={helperText}
      errorText={errorText}
      disabled={disabled}
      style={containerStyle}
    >
      <Pressable
        onPress={() => {
          if (!disabled) {
            inputRef.current?.focus();
          }
        }}
        accessible={false}
        style={[styles.cellsRow, { gap: theme.spacing.sm }]}
      >
        {Array.from({ length }, (_, index) => {
          const char = value[index] ?? '';
          const isActive = focused && index === activeIndex;
          const borderColor = errorText
            ? theme.colors.errorFocus
            : isActive
              ? theme.colors.primary
              : theme.colors.base300;

          return (
            <View
              key={index}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={[
                styles.cell,
                {
                  minWidth: theme.metrics.minTouchTarget,
                  minHeight: 48,
                  borderRadius: theme.radii.btn,
                  borderColor,
                  borderWidth: isActive || errorText ? 1.5 : 1,
                  backgroundColor: disabled ? theme.colors.base200 : theme.colors.base100,
                },
                disabled && styles.disabled,
              ]}
            >
              <Typography variant="h4" weight="bold" color="baseContent">
                {char ? (secureTextEntry ? '•' : char) : ''}
              </Typography>
            </View>
          );
        })}

        <TextInput
          ref={inputRef}
          testID={testID}
          value={value}
          onChangeText={handleChange}
          maxLength={length}
          editable={!disabled}
          keyboardType={keyboardType}
          autoComplete="one-time-code"
          textContentType="oneTimeCode"
          accessibilityLabel={accessibilityLabel ?? label ?? `Código de ${length} dígitos`}
          accessibilityState={{ disabled }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={styles.hiddenInput}
        />
      </Pressable>
    </FieldContainer>
  );
}

const styles = StyleSheet.create({
  cellsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  cell: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0.01,
    width: '100%',
    height: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
});
