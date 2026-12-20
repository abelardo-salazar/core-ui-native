import React, { forwardRef, useEffect, useState, type ReactNode } from 'react';
import { type TextInput } from 'react-native';

import { Input, type InputProps } from '../Input';
import { Typography } from '../Typography';

export interface NumberInputProps extends Omit<
  InputProps,
  'value' | 'defaultValue' | 'onChangeText' | 'keyboardType'
> {
  /** Controlled numeric value. Use `null` or `undefined` for empty state. */
  value?: number | null;
  /** Uncontrolled initial numeric value. */
  defaultValue?: number | null;
  /** Called with the parsed number or `null` when empty/incomplete. */
  onValueChange?: (value: number | null) => void;
  /** Minimum allowed value enforced on blur. */
  min?: number;
  /** Maximum allowed value enforced on blur. */
  max?: number;
  /** Maximum number of decimal digits. Use `0` for integers only. */
  precision?: number;
  /** Allows negative numbers. Defaults to `true` when `min` is omitted or `< 0`. */
  allowNegative?: boolean;
  /** Optional prefix text or element displayed inside the input. */
  prefix?: ReactNode;
  /** Optional suffix text or element displayed inside the input. */
  suffix?: ReactNode;
}

function sanitizeNumericText(raw: string, allowNegative: boolean, precision?: number): string {
  const normalized = raw.replace(/,/g, '.');
  let result = '';
  let hasDecimal = false;
  let decimalCount = 0;

  for (let i = 0; i < normalized.length; i += 1) {
    const ch = normalized[i];
    if (!ch) {
      continue;
    }
    if (ch >= '0' && ch <= '9') {
      if (hasDecimal) {
        if (precision !== undefined && decimalCount >= precision) {
          continue;
        }
        decimalCount += 1;
      }
      result += ch;
    } else if (ch === '-' && allowNegative && result.length === 0) {
      result += ch;
    } else if (ch === '.' && !hasDecimal && precision !== 0) {
      hasDecimal = true;
      result += ch;
    }
  }

  return result;
}

function formatNumberValue(value: number | null | undefined, precision?: number): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '';
  }
  return precision !== undefined ? value.toFixed(precision) : String(value);
}

function parseNumericText(text: string): number | null {
  if (text === '' || text === '-' || text === '.' || text === '-.') {
    return null;
  }
  const parsed = Number(text);
  return Number.isFinite(parsed) ? parsed : null;
}

function clampValue(value: number, min?: number, max?: number): number {
  let next = value;
  if (min !== undefined && next < min) {
    next = min;
  }
  if (max !== undefined && next > max) {
    next = max;
  }
  return next;
}

export const NumberInput = forwardRef<TextInput, NumberInputProps>(function NumberInput(
  {
    value,
    defaultValue,
    onValueChange,
    min,
    max,
    precision,
    allowNegative,
    prefix,
    suffix,
    leftAddon,
    rightAddon,
    onBlur,
    disabled = false,
    ...rest
  },
  ref,
) {
  const isControlled = value !== undefined;
  const resolvedAllowNegative = allowNegative ?? (min === undefined || min < 0);

  const [text, setText] = useState<string>(() =>
    formatNumberValue(isControlled ? value : defaultValue, precision),
  );

  useEffect(() => {
    if (!isControlled) {
      return;
    }
    const currentParsed = parseNumericText(text);
    if (value === null || value === undefined) {
      if (text !== '') {
        setText('');
      }
      return;
    }
    if (currentParsed !== value) {
      setText(formatNumberValue(value, precision));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isControlled, value, precision]);

  const handleChangeText = (raw: string) => {
    const sanitized = sanitizeNumericText(raw, resolvedAllowNegative, precision);
    setText(sanitized);
    onValueChange?.(parseNumericText(sanitized));
  };

  const handleBlur: InputProps['onBlur'] = (event) => {
    const parsed = parseNumericText(text);
    if (parsed !== null) {
      const clamped = clampValue(parsed, min, max);
      const formatted = formatNumberValue(clamped, precision);
      setText(formatted);
      if (clamped !== parsed) {
        onValueChange?.(clamped);
      }
    } else if (text !== '') {
      setText('');
      onValueChange?.(null);
    }
    onBlur?.(event);
  };

  const resolvedLeftAddon =
    leftAddon ??
    (typeof prefix === 'string' ? (
      <Typography variant="bodySm" color="baseContentMuted" tabularNums>
        {prefix}
      </Typography>
    ) : (
      prefix
    ));

  const resolvedRightAddon =
    rightAddon ??
    (typeof suffix === 'string' ? (
      <Typography variant="bodySm" color="baseContentMuted" tabularNums>
        {suffix}
      </Typography>
    ) : (
      suffix
    ));

  return (
    <Input
      ref={ref}
      value={text}
      onChangeText={handleChangeText}
      onBlur={handleBlur}
      keyboardType="decimal-pad"
      tabularNums
      disabled={disabled}
      leftAddon={resolvedLeftAddon}
      rightAddon={resolvedRightAddon}
      {...rest}
    />
  );
});
