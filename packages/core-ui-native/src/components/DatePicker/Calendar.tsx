import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export interface CalendarProps {
  /** Controlled selected date. */
  value?: Date;
  /** Initial selected date for uncontrolled mode. */
  defaultValue?: Date;
  /** Optional selected date range for visual highlighting. */
  range?: { start: Date | null; end: Date | null };
  /** Called when a date is selected. */
  onChange?: (date: Date) => void;
  /** Minimum selectable date (inclusive, compared by calendar day). */
  minDate?: Date;
  /** Maximum selectable date (inclusive, compared by calendar day). */
  maxDate?: Date;
  /** Controlled visible month (any Date within that month). */
  month?: Date;
  /** Called when the user navigates to another month. */
  onMonthChange?: (month: Date) => void;
  /** First day of week: `0` (Sunday) or `1` (Monday). Defaults to `1`. */
  weekStartsOn?: 0 | 1;
  /** Custom month names (12 entries). */
  localeMonths?: readonly string[];
  /** Custom weekday short labels (7 entries starting Sunday). */
  localeWeekdays?: readonly string[];
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

const DEFAULT_MONTHS = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
] as const;

const DEFAULT_WEEKDAYS = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'] as const;

function toDayStart(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function getMonthStart(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function Calendar({
  value,
  defaultValue,
  range,
  onChange,
  minDate,
  maxDate,
  month,
  onMonthChange,
  weekStartsOn = 1,
  localeMonths = DEFAULT_MONTHS,
  localeWeekdays = DEFAULT_WEEKDAYS,
  style,
  testID,
}: CalendarProps) {
  const { theme } = useTheme();
  const [internalValue, setInternalValue] = useState<Date | undefined>(defaultValue);
  const [internalMonth, setInternalMonth] = useState<Date>(() =>
    getMonthStart(value ?? defaultValue ?? new Date()),
  );

  const isControlledValue = value !== undefined;
  const selectedDate = isControlledValue ? value : internalValue;

  const isControlledMonth = month !== undefined;
  const activeMonth = getMonthStart(isControlledMonth ? month : internalMonth);

  const weekdayHeaders = useMemo(() => {
    if (weekStartsOn === 0) {
      return [...localeWeekdays];
    }
    return [...localeWeekdays.slice(1), localeWeekdays[0] ?? 'Do'];
  }, [localeWeekdays, weekStartsOn]);

  const calendarCells = useMemo(() => {
    const year = activeMonth.getFullYear();
    const monthIndex = activeMonth.getMonth();
    const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();
    const offset = (firstDayOfWeek - weekStartsOn + 7) % 7;
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    const cells: Array<Date | null> = [];
    for (let i = 0; i < offset; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push(new Date(year, monthIndex, day));
    }
    while (cells.length % 7 !== 0) {
      cells.push(null);
    }
    return cells;
  }, [activeMonth, weekStartsOn]);

  const changeMonth = (delta: number) => {
    const next = new Date(activeMonth.getFullYear(), activeMonth.getMonth() + delta, 1);
    if (!isControlledMonth) {
      setInternalMonth(next);
    }
    onMonthChange?.(next);
  };

  const isDateDisabled = (date: Date): boolean => {
    const day = toDayStart(date).getTime();
    if (minDate && day < toDayStart(minDate).getTime()) {
      return true;
    }
    if (maxDate && day > toDayStart(maxDate).getTime()) {
      return true;
    }
    return false;
  };

  const handleSelectDate = (date: Date) => {
    if (isDateDisabled(date)) {
      return;
    }
    if (!isControlledValue) {
      setInternalValue(date);
    }
    onChange?.(date);
  };

  const monthLabel = `${localeMonths[activeMonth.getMonth()] ?? ''} ${activeMonth.getFullYear()}`;
  const today = new Date();

  return (
    <View testID={testID} style={[styles.container, { gap: theme.spacing.sm }, style]}>
      <View style={styles.header}>
        <Pressable
          testID={testID ? `${testID}-prev-month` : undefined}
          onPress={() => changeMonth(-1)}
          accessibilityRole="button"
          accessibilityLabel="Mes anterior"
          style={({ pressed }) => [
            styles.navButton,
            {
              minWidth: theme.metrics.minTouchTarget,
              minHeight: theme.metrics.minTouchTarget,
              borderRadius: theme.radii.btn,
              backgroundColor: pressed ? theme.colors.base200 : 'transparent',
            },
          ]}
        >
          <Typography variant="h4" color="baseContent">
            ‹
          </Typography>
        </Pressable>

        <Typography variant="label" weight="bold" color="baseContent" accessibilityRole="header">
          {monthLabel}
        </Typography>

        <Pressable
          testID={testID ? `${testID}-next-month` : undefined}
          onPress={() => changeMonth(1)}
          accessibilityRole="button"
          accessibilityLabel="Mes siguiente"
          style={({ pressed }) => [
            styles.navButton,
            {
              minWidth: theme.metrics.minTouchTarget,
              minHeight: theme.metrics.minTouchTarget,
              borderRadius: theme.radii.btn,
              backgroundColor: pressed ? theme.colors.base200 : 'transparent',
            },
          ]}
        >
          <Typography variant="h4" color="baseContent">
            ›
          </Typography>
        </Pressable>
      </View>

      <View style={styles.weekRow}>
        {weekdayHeaders.map((dayLabel) => (
          <View key={dayLabel} style={styles.dayCell}>
            <Typography variant="caption" weight="medium" color="baseContent" style={styles.muted}>
              {dayLabel}
            </Typography>
          </View>
        ))}
      </View>

      <View style={styles.grid}>
        {calendarCells.map((cellDate, index) => {
          if (!cellDate) {
            return <View key={`empty-${index}`} style={styles.dayCell} />;
          }

          const cellTime = toDayStart(cellDate).getTime();
          const rangeStartTime = range?.start ? toDayStart(range.start).getTime() : null;
          const rangeEndTime = range?.end ? toDayStart(range.end).getTime() : null;
          const isRangeStart = rangeStartTime !== null && cellTime === rangeStartTime;
          const isRangeEnd = rangeEndTime !== null && cellTime === rangeEndTime;
          const isInRange =
            rangeStartTime !== null &&
            rangeEndTime !== null &&
            cellTime > Math.min(rangeStartTime, rangeEndTime) &&
            cellTime < Math.max(rangeStartTime, rangeEndTime);
          const selected = range
            ? isRangeStart || isRangeEnd
            : selectedDate
              ? isSameDay(cellDate, selectedDate)
              : false;
          const isToday = isSameDay(cellDate, today);
          const disabled = isDateDisabled(cellDate);
          const dayNumber = cellDate.getDate();

          return (
            <Pressable
              key={cellDate.toISOString()}
              testID={testID ? `${testID}-day-${dayNumber}` : undefined}
              disabled={disabled}
              onPress={disabled ? undefined : () => handleSelectDate(cellDate)}
              accessibilityRole="button"
              accessibilityLabel={`${dayNumber} de ${monthLabel}`}
              accessibilityState={{ selected, disabled }}
              style={({ pressed }) => [
                styles.dayCell,
                {
                  minHeight: theme.metrics.minTouchTarget,
                  borderRadius: isInRange ? 0 : theme.radii.btn,
                  backgroundColor: selected
                    ? theme.colors.primary
                    : isInRange
                      ? theme.colors.base200
                      : pressed && !disabled
                        ? theme.colors.base200
                        : 'transparent',
                  borderWidth: isToday && !selected ? 1 : 0,
                  borderColor: theme.colors.primary,
                },
                disabled && styles.disabled,
              ]}
            >
              <Typography
                variant="bodySm"
                weight={selected || isToday ? 'bold' : 'regular'}
                color={selected ? 'primaryContent' : 'baseContent'}
              >
                {dayNumber}
              </Typography>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekRow: {
    flexDirection: 'row',
    width: '100%',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
  },
  dayCell: {
    width: '14.2857%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  muted: {
    opacity: 0.65,
  },
  disabled: {
    opacity: 0.35,
  },
});
