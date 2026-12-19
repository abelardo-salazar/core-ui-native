import React, { forwardRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export interface SearchBarProps extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  /** Current search query. */
  value: string;
  /** Callback invoked when query text changes. */
  onChangeText: (text: string) => void;
  /** Placeholder text. Defaults to `'Buscar...'`. */
  placeholder?: string;
  /** Shows a loading spinner inside the bar. */
  loading?: boolean;
  /** Disables editing and clear/cancel interactions. */
  disabled?: boolean;
  /** Optional leading icon slot. */
  leftIcon?: React.ReactNode;
  /** Accessible label for the clear button. Defaults to `'Limpiar búsqueda'`. */
  clearLabel?: string;
  /** Optional cancel button label; renders a cancel action when provided. */
  cancelLabel?: string;
  /** Callback invoked when clear button is pressed. */
  onClear?: () => void;
  /** Callback invoked when cancel button is pressed. */
  onCancel?: () => void;
  /** Optional outer container style. */
  containerStyle?: StyleProp<ViewStyle>;
}

const CLEAR_BUTTON_SIZE = 24;

export const SearchBar = forwardRef<TextInput, SearchBarProps>(function SearchBar(
  {
    value,
    onChangeText,
    placeholder = 'Buscar...',
    loading = false,
    disabled = false,
    leftIcon,
    clearLabel = 'Limpiar búsqueda',
    cancelLabel,
    onClear,
    onCancel,
    containerStyle,
    style,
    placeholderTextColor,
    returnKeyType = 'search',
    allowFontScaling = true,
    accessibilityLabel = 'Buscar',
    onFocus,
    onBlur,
    ...rest
  },
  ref,
) {
  const { theme } = useTheme();
  const [focused, setFocused] = useState(false);
  const clearHitSlop = getMinTouchHitSlop(
    CLEAR_BUTTON_SIZE,
    CLEAR_BUTTON_SIZE,
    theme.metrics.minTouchTarget,
  );

  const handleClear = () => {
    if (disabled) {
      return;
    }
    onChangeText('');
    onClear?.();
  };

  return (
    <View style={[styles.row, { gap: theme.spacing.sm }, containerStyle]}>
      <View
        style={[
          styles.inputWrapper,
          {
            minHeight: theme.metrics.minTouchTarget,
            borderRadius: theme.radii.pill,
            borderColor: focused ? theme.colors.primary : theme.colors.base300,
            borderWidth: focused ? 1.5 : 1,
            backgroundColor: disabled ? theme.colors.base200 : theme.colors.base100,
            paddingHorizontal: theme.spacing.md,
            gap: theme.spacing.xs,
          },
          disabled && styles.disabled,
        ]}
      >
        {leftIcon ? (
          <View style={styles.iconSlot}>{leftIcon}</View>
        ) : (
          <Typography
            variant="bodySm"
            color="baseContent"
            accessibilityElementsHidden
            importantForAccessibility="no"
            style={styles.searchGlyph}
          >
            ⌕
          </Typography>
        )}

        <TextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor ?? theme.colors.baseContentMuted}
          editable={!disabled}
          returnKeyType={returnKeyType}
          allowFontScaling={allowFontScaling}
          accessibilityRole="search"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ disabled }}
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

        {loading ? (
          <ActivityIndicator size="small" color={theme.colors.primary} />
        ) : value.length > 0 && !disabled ? (
          <Pressable
            onPress={handleClear}
            hitSlop={clearHitSlop}
            accessibilityRole="button"
            accessibilityLabel={clearLabel}
            style={({ pressed }) => [
              styles.clearButton,
              { backgroundColor: theme.colors.base300 },
              pressed && styles.pressed,
            ]}
          >
            <Typography variant="caption" weight="bold" color="baseContent">
              ×
            </Typography>
          </Pressable>
        ) : null}
      </View>

      {cancelLabel ? (
        <Pressable
          onPress={onCancel}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel={cancelLabel}
          accessibilityState={{ disabled }}
          style={({ pressed }) => [
            styles.cancelButton,
            { minHeight: theme.metrics.minTouchTarget, paddingHorizontal: theme.spacing.xs },
            pressed && !disabled && styles.pressed,
            disabled && styles.disabled,
          ]}
        >
          <Typography variant="label" color="primary">
            {cancelLabel}
          </Typography>
        </Pressable>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    paddingVertical: 8,
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchGlyph: {
    opacity: 0.7,
    fontSize: 18,
  },
  clearButton: {
    width: CLEAR_BUTTON_SIZE,
    height: CLEAR_BUTTON_SIZE,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.5,
  },
});
