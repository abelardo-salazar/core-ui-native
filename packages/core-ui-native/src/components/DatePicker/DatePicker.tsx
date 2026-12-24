import React, { useState, type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { SelectionField } from '../SelectionField';
import { Calendar } from './Calendar';
import { CalendarIcon } from './CalendarIcon';

export interface DatePickerProps {
  /** Controlled selected date. */
  value?: Date;
  /** Initial selected date for uncontrolled mode. */
  defaultValue?: Date;
  /** Called when the user selects or clears a date. */
  onChange?: (date: Date | undefined) => void;
  /** Minimum selectable date. */
  minDate?: Date;
  /** Maximum selectable date. */
  maxDate?: Date;
  /** Field label rendered above the trigger. */
  label?: string;
  /** Placeholder shown when no date is selected. Defaults to `'Seleccionar fecha...'`. */
  placeholder?: string;
  /** Supporting helper text rendered below when there is no error. */
  helperText?: string;
  /** Validation error message. */
  errorText?: string;
  /** Marks the field as required. */
  required?: boolean;
  /** Shows loading indicator and disables opening. */
  loading?: boolean;
  /** Disables interaction. */
  disabled?: boolean;
  /** Allows clearing the selected date. Defaults to `false`. */
  clearable?: boolean;
  /** Label for the clear button. Defaults to `'Limpiar fecha'`. */
  clearLabel?: string;
  /** Custom date formatter for the trigger display. */
  formatDate?: (date: Date) => string;
  /** Optional title for the calendar bottom sheet. */
  sheetTitle?: string;
  /** Optional leading icon in the trigger field. */
  leftIcon?: ReactNode;
  /** Optional trailing icon in the trigger field; defaults to a calendar icon. */
  rightIcon?: ReactNode;
  /** Optional outer container style. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

function defaultFormatDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export function DatePicker({
  value,
  defaultValue,
  onChange,
  minDate,
  maxDate,
  label,
  placeholder = 'Seleccionar fecha...',
  helperText,
  errorText,
  required = false,
  loading = false,
  disabled = false,
  clearable = false,
  clearLabel = 'Limpiar fecha',
  formatDate = defaultFormatDate,
  sheetTitle,
  leftIcon,
  rightIcon,
  containerStyle,
  testID,
}: DatePickerProps) {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<Date | undefined>(defaultValue);

  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;

  const handleSelect = (nextDate: Date) => {
    if (!isControlled) {
      setInternalValue(nextDate);
    }
    onChange?.(nextDate);
    setOpen(false);
  };

  const handleClear = () => {
    if (!isControlled) {
      setInternalValue(undefined);
    }
    onChange?.(undefined);
    setOpen(false);
  };

  return (
    <>
      <SelectionField
        testID={testID}
        label={label}
        value={activeValue ? formatDate(activeValue) : undefined}
        placeholder={placeholder}
        helperText={helperText}
        errorText={errorText}
        required={required}
        loading={loading}
        disabled={disabled}
        leftIcon={leftIcon}
        rightIcon={
          rightIcon ?? (
            <CalendarIcon
              testID={testID ? `${testID}-calendar-icon` : undefined}
              color={activeValue ? theme.colors.baseContent : theme.colors.baseContentMuted}
            />
          )
        }
        containerStyle={containerStyle}
        onPress={() => setOpen(true)}
      />

      <BottomSheet
        visible={open}
        onClose={() => setOpen(false)}
        title={sheetTitle ?? label ?? 'Seleccionar fecha'}
        showCloseButton
        testID={testID ? `${testID}-sheet` : undefined}
        footer={
          clearable && activeValue !== undefined ? (
            <Button
              testID={testID ? `${testID}-clear` : undefined}
              variant="ghost"
              fullWidth
              onPress={handleClear}
            >
              {clearLabel}
            </Button>
          ) : undefined
        }
      >
        <Calendar
          testID={testID ? `${testID}-calendar` : undefined}
          value={activeValue}
          minDate={minDate}
          maxDate={maxDate}
          onChange={handleSelect}
        />
      </BottomSheet>
    </>
  );
}
