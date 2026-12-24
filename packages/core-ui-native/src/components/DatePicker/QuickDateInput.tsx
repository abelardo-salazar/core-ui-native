import React, { type ReactNode, useId, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';
import { FieldContainer } from '../_internal/FieldContainer';
import { DatePicker } from './DatePicker';

export interface QuickDatePreset {
  /** Unique identifier for this preset. */
  key: string;
  /** Visible and accessible label rendered inside the pill. */
  label: string;
  /** Resolves the preset date relative to `referenceDate`. */
  getDate: (referenceDate: Date) => Date;
  /** Disables this specific preset. */
  disabled?: boolean;
}

export interface QuickDateInputProps {
  /** Controlled selected date. */
  value?: Date;
  /** Initial selected date for uncontrolled mode. */
  defaultValue?: Date;
  /** Called when the user selects a preset or changes/clears the date picker. */
  onChange?: (date: Date | undefined) => void;
  /** Preset options rendered before the "Other..." pill. */
  presets?: readonly QuickDatePreset[];
  /** Reference date used to resolve relative presets. Defaults to today. */
  referenceDate?: Date;
  /** Label for the custom date pill. Defaults to `'Otra...'`. */
  otherLabel?: string;
  /** Field label associated with the radiogroup via `aria-labelledby`. */
  label?: string;
  /** Supporting helper text rendered below when there is no error. */
  helperText?: string;
  /** Validation error message. */
  errorText?: string;
  /** Marks the field as required. */
  required?: boolean;
  /** Disables all presets and the embedded date picker. */
  disabled?: boolean;
  /** Minimum selectable date. */
  minDate?: Date;
  /** Maximum selectable date. */
  maxDate?: Date;
  /** Placeholder shown in the embedded `DatePicker` when no date is selected. */
  placeholder?: string;
  /** Allows clearing the selected date in the embedded `DatePicker`. */
  clearable?: boolean;
  /** Label for the clear button in the embedded `DatePicker`. */
  clearLabel?: string;
  /** Custom date formatter for the embedded `DatePicker`. */
  formatDate?: (date: Date) => string;
  /** Optional title for the calendar bottom sheet. */
  sheetTitle?: string;
  /** Optional leading icon in the embedded `DatePicker` trigger. */
  leftIcon?: ReactNode;
  /** Optional trailing icon in the embedded `DatePicker` trigger. */
  rightIcon?: ReactNode;
  /** Optional outer container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional test identifier. */
  testID?: string;
}

const OTHER_KEY = '__other__';

interface KeyboardEventLike {
  key: string;
  preventDefault?: () => void;
}

interface FocusableNode {
  focus?: () => void;
}

interface RadioPillOption {
  key: string;
  testIdSuffix: string;
  label: string;
  disabled: boolean;
  date?: Date;
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameCalendarDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isDateOutOfRange(date: Date, minDate?: Date, maxDate?: Date): boolean {
  const target = startOfDay(date).getTime();
  if (minDate !== undefined && target < startOfDay(minDate).getTime()) {
    return true;
  }
  if (maxDate !== undefined && target > startOfDay(maxDate).getTime()) {
    return true;
  }
  return false;
}

function getTintedBackground(color: string, alphaHex: string): string {
  const trimmed = color.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
    return `${trimmed}${alphaHex}`;
  }
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const r = trimmed[1];
    const g = trimmed[2];
    const b = trimmed[3];
    return `#${r}${r}${g}${g}${b}${b}${alphaHex}`;
  }
  return trimmed;
}

export const DEFAULT_QUICK_DATE_PRESETS: readonly QuickDatePreset[] = [
  {
    key: 'today',
    label: 'Hoy',
    getDate: (ref) => startOfDay(ref),
  },
  {
    key: 'yesterday',
    label: 'Ayer',
    getDate: (ref) => new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - 1),
  },
];

export function QuickDateInput({
  value,
  defaultValue,
  onChange,
  presets = DEFAULT_QUICK_DATE_PRESETS,
  referenceDate,
  otherLabel = 'Otra...',
  label,
  helperText,
  errorText,
  required = false,
  disabled = false,
  minDate,
  maxDate,
  placeholder,
  clearable,
  clearLabel,
  formatDate,
  sheetTitle,
  leftIcon,
  rightIcon,
  style,
  testID,
}: QuickDateInputProps) {
  const { theme } = useTheme();
  const generatedId = useId();
  const labelId = `quick-date-label-${generatedId}`;

  const defaultReferenceDate = useMemo(() => new Date(), []);
  const activeReferenceDate = referenceDate ?? defaultReferenceDate;

  const [internalValue, setInternalValue] = useState<Date | undefined>(defaultValue);
  const [isOtherSelected, setIsOtherSelected] = useState(false);
  const itemRefs = useRef<Record<string, FocusableNode | null>>({});

  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;

  const resolvedPresets = useMemo(
    () =>
      presets.map((preset) => {
        const presetDate = preset.getDate(activeReferenceDate);
        const outOfRange = isDateOutOfRange(presetDate, minDate, maxDate);
        return {
          key: preset.key,
          testIdSuffix: preset.key,
          label: preset.label,
          date: presetDate,
          disabled: disabled || Boolean(preset.disabled) || outOfRange,
        };
      }),
    [activeReferenceDate, disabled, maxDate, minDate, presets],
  );

  const matchedPresetKey = useMemo(() => {
    if (!activeValue) {
      return undefined;
    }
    return resolvedPresets.find((preset) => isSameCalendarDay(preset.date, activeValue))?.key;
  }, [activeValue, resolvedPresets]);

  const showDatePicker =
    isOtherSelected || (activeValue !== undefined && matchedPresetKey === undefined);
  const selectedOptionKey = showDatePicker ? OTHER_KEY : matchedPresetKey;

  const options: RadioPillOption[] = useMemo(
    () => [
      ...resolvedPresets,
      {
        key: OTHER_KEY,
        testIdSuffix: 'other',
        label: otherLabel,
        disabled,
      },
    ],
    [disabled, otherLabel, resolvedPresets],
  );

  const enabledOptions = useMemo(() => options.filter((opt) => !opt.disabled), [options]);

  const activeTabKey = useMemo(() => {
    if (selectedOptionKey && enabledOptions.some((opt) => opt.key === selectedOptionKey)) {
      return selectedOptionKey;
    }
    return enabledOptions[0]?.key;
  }, [enabledOptions, selectedOptionKey]);

  const selectOption = (optionKey: string) => {
    if (disabled) {
      return;
    }
    const target = options.find((opt) => opt.key === optionKey);
    if (!target || target.disabled) {
      return;
    }
    if (target.key === OTHER_KEY) {
      setIsOtherSelected(true);
      return;
    }
    setIsOtherSelected(false);
    if (!isControlled) {
      setInternalValue(target.date);
    }
    onChange?.(target.date);
  };

  const handleDatePickerChange = (nextDate: Date | undefined) => {
    if (!isControlled) {
      setInternalValue(nextDate);
    }
    onChange?.(nextDate);
  };

  const handleKeyDown = (currentKey: string, event: KeyboardEventLike) => {
    if (disabled || enabledOptions.length === 0) {
      return;
    }

    const { key } = event;
    if (key === ' ' || key === 'Enter') {
      event.preventDefault?.();
      selectOption(currentKey);
      return;
    }

    const currentIndex = enabledOptions.findIndex((opt) => opt.key === currentKey);
    let nextOption: RadioPillOption | undefined;

    if (key === 'ArrowRight' || key === 'ArrowDown') {
      event.preventDefault?.();
      const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % enabledOptions.length;
      nextOption = enabledOptions[nextIndex];
    } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
      event.preventDefault?.();
      const prevIndex =
        currentIndex === -1
          ? enabledOptions.length - 1
          : (currentIndex - 1 + enabledOptions.length) % enabledOptions.length;
      nextOption = enabledOptions[prevIndex];
    } else if (key === 'Home') {
      event.preventDefault?.();
      nextOption = enabledOptions[0];
    } else if (key === 'End') {
      event.preventDefault?.();
      nextOption = enabledOptions[enabledOptions.length - 1];
    }

    if (nextOption) {
      selectOption(nextOption.key);
      itemRefs.current[nextOption.key]?.focus?.();
    }
  };

  const groupWebProps = {
    role: 'radiogroup' as const,
    'aria-labelledby': label ? labelId : undefined,
  };

  const accentColor = theme.colors.primary;
  const selectedBg = getTintedBackground(accentColor, '14');

  return (
    <FieldContainer
      label={label}
      required={required}
      helperText={helperText}
      errorText={errorText}
      disabled={disabled}
      nativeID={label ? labelId : undefined}
      style={style}
    >
      <View style={[styles.container, { gap: theme.spacing.sm }]}>
        <View
          testID={testID}
          accessibilityRole="radiogroup"
          accessibilityLabelledBy={label ? labelId : undefined}
          {...(groupWebProps as object)}
          style={[styles.pills, { gap: theme.spacing.sm }]}
        >
          {options.map((option) => {
            const selected = selectedOptionKey === option.key;
            const isTabbable = !option.disabled && activeTabKey === option.key;

            const webAccessibilityProps = {
              role: 'radio' as const,
              'aria-checked': selected,
              'aria-disabled': option.disabled,
              tabIndex: isTabbable ? 0 : -1,
              onKeyDown: (event: KeyboardEventLike) => handleKeyDown(option.key, event),
            };

            return (
              <Pressable
                key={option.key}
                ref={(node) => {
                  itemRefs.current[option.key] = node as FocusableNode | null;
                }}
                testID={testID ? `${testID}-preset-${option.testIdSuffix}` : undefined}
                disabled={option.disabled}
                onPress={option.disabled ? undefined : () => selectOption(option.key)}
                accessibilityRole="radio"
                accessibilityLabel={option.label}
                accessibilityState={{ checked: selected, disabled: option.disabled }}
                {...(webAccessibilityProps as object)}
                style={({ pressed }) => [
                  styles.pill,
                  {
                    minHeight: theme.metrics.minTouchTarget,
                    borderRadius: theme.radii.pill,
                    paddingHorizontal: theme.spacing.md,
                    paddingVertical: theme.spacing.xs,
                    borderWidth: selected ? 1.5 : 1,
                    borderColor: selected ? accentColor : theme.colors.base300,
                    backgroundColor: selected
                      ? selectedBg
                      : pressed && !option.disabled
                        ? theme.colors.base200
                        : theme.colors.base100,
                    opacity: option.disabled ? 0.45 : 1,
                  },
                ]}
              >
                <Typography
                  variant="label"
                  weight={selected ? 'bold' : 'medium'}
                  style={{ color: selected ? accentColor : theme.colors.baseContent }}
                  numberOfLines={1}
                >
                  {option.label}
                </Typography>
              </Pressable>
            );
          })}
        </View>

        {showDatePicker ? (
          <DatePicker
            testID={testID ? `${testID}-datepicker` : undefined}
            value={activeValue}
            onChange={handleDatePickerChange}
            minDate={minDate}
            maxDate={maxDate}
            placeholder={placeholder}
            disabled={disabled}
            clearable={clearable}
            clearLabel={clearLabel}
            formatDate={formatDate}
            sheetTitle={sheetTitle}
            leftIcon={leftIcon}
            rightIcon={rightIcon}
          />
        ) : null}
      </View>
    </FieldContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  pills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
