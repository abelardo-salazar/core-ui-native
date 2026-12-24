import React, { useState, type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { SelectionField } from '../SelectionField';
import { Typography } from '../Typography';
import { Calendar } from './Calendar';
import { CalendarIcon } from './CalendarIcon';

export interface DateRangeValue {
  start: Date | null;
  end: Date | null;
}

export interface DateRangePreset {
  /** Unique preset identifier. */
  key: string;
  /** Visible preset label. */
  label: string;
  /** Range applied when the preset is selected. */
  range: DateRangeValue;
}

export interface DateRangePickerProps {
  /** Controlled selected date range. */
  value?: DateRangeValue;
  /** Initial selected date range for uncontrolled mode. */
  defaultValue?: DateRangeValue;
  /** Called when the user applies or clears a date range. */
  onChange?: (range: DateRangeValue) => void;
  /** Optional quick preset ranges rendered above the calendar. */
  presets?: readonly DateRangePreset[];
  /** Minimum selectable date. */
  minDate?: Date;
  /** Maximum selectable date. */
  maxDate?: Date;
  /** Field label rendered above the trigger. */
  label?: string;
  /** Placeholder shown when no range is selected. Defaults to `'Seleccionar rango...'`. */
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
  /** Allows clearing the selected range. Defaults to `false`. */
  clearable?: boolean;
  /** Label for the clear button. Defaults to `'Limpiar rango'`. */
  clearLabel?: string;
  /** Label for the apply button. Defaults to `'Aplicar'`. */
  applyLabel?: string;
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

const EMPTY_RANGE: DateRangeValue = { start: null, end: null };

function defaultFormatDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

function toDayTime(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function formatRangeValue(
  range: DateRangeValue,
  formatDate: (date: Date) => string,
): string | undefined {
  if (!range.start && !range.end) {
    return undefined;
  }
  if (range.start && range.end) {
    return `${formatDate(range.start)} - ${formatDate(range.end)}`;
  }
  if (range.start) {
    return `${formatDate(range.start)} - ...`;
  }
  return `... - ${formatDate(range.end!)}`;
}

export function DateRangePicker({
  value,
  defaultValue = EMPTY_RANGE,
  onChange,
  presets,
  minDate,
  maxDate,
  label,
  placeholder = 'Seleccionar rango...',
  helperText,
  errorText,
  required = false,
  loading = false,
  disabled = false,
  clearable = false,
  clearLabel = 'Limpiar rango',
  applyLabel = 'Aplicar',
  formatDate = defaultFormatDate,
  sheetTitle,
  leftIcon,
  rightIcon,
  containerStyle,
  testID,
}: DateRangePickerProps) {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<DateRangeValue>(defaultValue);
  const [draft, setDraft] = useState<DateRangeValue>(value ?? defaultValue);

  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;

  const handleOpen = () => {
    setDraft(activeValue);
    setOpen(true);
  };

  const handleDaySelect = (day: Date) => {
    if (!draft.start || (draft.start && draft.end)) {
      setDraft({ start: day, end: null });
      return;
    }

    const startTime = toDayTime(draft.start);
    const dayTime = toDayTime(day);
    if (dayTime < startTime) {
      setDraft({ start: day, end: draft.start });
    } else {
      setDraft({ start: draft.start, end: day });
    }
  };

  const handleApply = () => {
    if (!isControlled) {
      setInternalValue(draft);
    }
    onChange?.(draft);
    setOpen(false);
  };

  const handleClear = () => {
    if (!isControlled) {
      setInternalValue(EMPTY_RANGE);
    }
    setDraft(EMPTY_RANGE);
    onChange?.(EMPTY_RANGE);
    setOpen(false);
  };

  const displayValue = formatRangeValue(activeValue, formatDate);
  const hasAnyValue = Boolean(activeValue.start || activeValue.end || draft.start || draft.end);

  return (
    <>
      <SelectionField
        testID={testID}
        label={label}
        value={displayValue}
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
              color={displayValue ? theme.colors.baseContent : theme.colors.baseContentMuted}
            />
          )
        }
        containerStyle={containerStyle}
        onPress={handleOpen}
      />

      <BottomSheet
        visible={open}
        onClose={() => setOpen(false)}
        title={sheetTitle ?? label ?? 'Seleccionar rango'}
        showCloseButton
        testID={testID ? `${testID}-sheet` : undefined}
        footer={
          <View style={[styles.footer, { gap: theme.spacing.sm }]}>
            {clearable && hasAnyValue ? (
              <Button
                testID={testID ? `${testID}-clear` : undefined}
                variant="ghost"
                fullWidth
                onPress={handleClear}
              >
                {clearLabel}
              </Button>
            ) : null}
            <Button
              testID={testID ? `${testID}-apply` : undefined}
              variant="primary"
              fullWidth
              onPress={handleApply}
            >
              {applyLabel}
            </Button>
          </View>
        }
      >
        <View style={{ gap: theme.spacing.md }}>
          {presets && presets.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={[styles.presetsRow, { gap: theme.spacing.xs }]}
            >
              {presets.map((preset) => (
                <Pressable
                  key={preset.key}
                  testID={testID ? `${testID}-preset-${preset.key}` : undefined}
                  onPress={() => setDraft(preset.range)}
                  accessibilityRole="button"
                  accessibilityLabel={preset.label}
                  style={({ pressed }) => [
                    styles.presetPill,
                    {
                      minHeight: theme.metrics.minTouchTarget,
                      paddingHorizontal: theme.spacing.md,
                      borderRadius: theme.radii.pill,
                      borderWidth: 1,
                      borderColor: theme.colors.base300,
                      backgroundColor: pressed ? theme.colors.base300 : theme.colors.base200,
                    },
                  ]}
                >
                  <Typography variant="caption" weight="medium" color="baseContent">
                    {preset.label}
                  </Typography>
                </Pressable>
              ))}
            </ScrollView>
          ) : null}

          <Calendar
            testID={testID ? `${testID}-calendar` : undefined}
            range={draft}
            minDate={minDate}
            maxDate={maxDate}
            onChange={handleDaySelect}
          />
        </View>
      </BottomSheet>
    </>
  );
}

const styles = StyleSheet.create({
  footer: {
    width: '100%',
  },
  presetsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  presetPill: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
