import React, { forwardRef, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, type TextInput } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { useThemedStyles } from '../../theme/useThemedStyles';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { Chip } from '../Chip';
import { NumberInput, type NumberInputProps } from '../NumberInput';
import { ScrollRow } from '../ScrollRow';
import { Typography } from '../Typography';
import { evaluateArithmeticExpression } from './arithmeticParser';

export interface CurrencyCalculatorReference {
  id: string;
  label: string;
  value: number;
  hint?: string;
}

export interface CurrencyCalculatorLabels {
  openCalculator?: string;
  title?: string;
  apply?: string;
  clear?: string;
  backspace?: string;
  divisionByZero?: string;
  invalidExpression?: string;
  referencesTitle?: string;
  previewPrefix?: string;
}

export interface CurrencyInputProps extends NumberInputProps {
  /** Currency symbol rendered as prefix or suffix. Defaults to `'$'`. */
  currencySymbol?: string;
  /** Optional ISO currency code (e.g. `'USD'`, `'VES'`, `'EUR'`). */
  currencyCode?: string;
  /** Position of the currency symbol. Defaults to `'prefix'`. */
  symbolPosition?: 'prefix' | 'suffix';
  /** Enables the optional arithmetic calculator bottom sheet trigger. Defaults to `false`. */
  enableCalculator?: boolean;
  /** Optional quick-insert reference chips displayed inside the calculator sheet. */
  calculatorReferences?: CurrencyCalculatorReference[];
  /** Configurable labels for calculator accessibility and UI copy. */
  calculatorLabels?: CurrencyCalculatorLabels;
  /** Custom formatter for the live calculator result preview. */
  formatPreview?: (value: number) => string;
}

const DEFAULT_LABELS: Required<CurrencyCalculatorLabels> = {
  openCalculator: 'Abrir calculadora',
  title: 'Calculadora',
  apply: 'Aplicar resultado',
  clear: 'Limpiar',
  backspace: 'Borrar último carácter',
  divisionByZero: 'No se puede dividir entre cero',
  invalidExpression: 'Expresión inválida',
  referencesTitle: 'Referencias',
  previewPrefix: '=',
};

const KEYPAD_ROWS: ReadonlyArray<
  ReadonlyArray<{ key: string; label: string; kind: 'digit' | 'op' | 'action' }>
> = [
  [
    { key: 'C', label: 'C', kind: 'action' },
    { key: '(', label: '(', kind: 'op' },
    { key: ')', label: ')', kind: 'op' },
    { key: '÷', label: '÷', kind: 'op' },
  ],
  [
    { key: '7', label: '7', kind: 'digit' },
    { key: '8', label: '8', kind: 'digit' },
    { key: '9', label: '9', kind: 'digit' },
    { key: '×', label: '×', kind: 'op' },
  ],
  [
    { key: '4', label: '4', kind: 'digit' },
    { key: '5', label: '5', kind: 'digit' },
    { key: '6', label: '6', kind: 'digit' },
    { key: '-', label: '-', kind: 'op' },
  ],
  [
    { key: '1', label: '1', kind: 'digit' },
    { key: '2', label: '2', kind: 'digit' },
    { key: '3', label: '3', kind: 'digit' },
    { key: '+', label: '+', kind: 'op' },
  ],
  [
    { key: '⌫', label: '⌫', kind: 'action' },
    { key: '0', label: '0', kind: 'digit' },
    { key: '.', label: '.', kind: 'digit' },
    { key: '=', label: '=', kind: 'action' },
  ],
];

function clampAndRound(
  value: number,
  precision: number,
  allowNegative: boolean,
  min?: number,
  max?: number,
): number {
  let next = value;
  if (!allowNegative && next < 0) {
    next = 0;
  }
  if (min !== undefined && next < min) {
    next = min;
  }
  if (max !== undefined && next > max) {
    next = max;
  }
  const factor = 10 ** precision;
  return Math.round(next * factor) / factor;
}

export const CurrencyInput = forwardRef<TextInput, CurrencyInputProps>(function CurrencyInput(
  {
    currencySymbol = '$',
    currencyCode,
    symbolPosition = 'prefix',
    precision = 2,
    allowNegative = false,
    prefix,
    suffix,
    rightAddon,
    enableCalculator = false,
    calculatorReferences,
    calculatorLabels,
    formatPreview,
    value,
    defaultValue,
    onValueChange,
    min,
    max,
    disabled = false,
    testID,
    ...rest
  },
  ref,
) {
  const { theme } = useTheme();
  const styles = useThemedStyles((t) => ({
    rightAddonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: t.spacing.xs,
    },
    calcTrigger: {
      minWidth: t.metrics.minTouchTarget,
      minHeight: t.metrics.minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: t.radii.btn,
      marginRight: -t.spacing.xs,
    },
    calcTriggerPressed: {
      backgroundColor: t.colors.base200,
    },
    calcTriggerDisabled: {
      opacity: 0.45,
    },
    display: {
      backgroundColor: t.colors.base200,
      borderRadius: t.radii.md,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: t.colors.base300,
      paddingHorizontal: t.spacing.md,
      paddingVertical: t.spacing.md,
      marginBottom: t.spacing.md,
      gap: t.spacing.xs,
    },
    referencesSection: {
      marginBottom: t.spacing.md,
      gap: t.spacing.xs,
    },
    keypad: {
      gap: t.spacing.sm,
    },
    keypadRow: {
      flexDirection: 'row',
      gap: t.spacing.sm,
    },
    keyButton: {
      flex: 1,
      minWidth: t.metrics.minTouchTarget,
      minHeight: t.metrics.minTouchTarget,
      borderRadius: t.radii.btn,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: t.colors.base300,
      backgroundColor: t.colors.base100,
    },
    keyButtonOp: {
      backgroundColor: t.colors.base200,
    },
    keyButtonAction: {
      backgroundColor: t.colors.base200,
    },
    keyButtonEquals: {
      backgroundColor: t.colors.primary,
      borderColor: t.colors.primary,
    },
    keyButtonPressed: {
      opacity: 0.78,
    },
  }));

  const [calcOpen, setCalcOpen] = useState(false);
  const [expression, setExpression] = useState('');

  const labels = useMemo(() => ({ ...DEFAULT_LABELS, ...calculatorLabels }), [calculatorLabels]);

  const resolvedPrefix = prefix ?? (symbolPosition === 'prefix' ? currencySymbol : undefined);
  const resolvedSuffix =
    suffix ?? (symbolPosition === 'suffix' ? (currencyCode ?? currencySymbol) : currencyCode);

  const defaultFormatPreview = (num: number): string => {
    const formatted = num.toFixed(precision);
    if (symbolPosition === 'suffix') {
      return `${formatted} ${currencyCode ?? currencySymbol}`;
    }
    return currencyCode
      ? `${currencySymbol}${formatted} ${currencyCode}`
      : `${currencySymbol}${formatted}`;
  };

  const previewFormatter = formatPreview ?? defaultFormatPreview;

  const parseResult = useMemo(() => evaluateArithmeticExpression(expression), [expression]);

  const openCalculator = () => {
    if (disabled) {
      return;
    }
    const seed = value ?? defaultValue;
    setExpression(seed !== null && seed !== undefined && Number.isFinite(seed) ? String(seed) : '');
    setCalcOpen(true);
  };

  const handleKeyPress = (key: string) => {
    if (key === 'C') {
      setExpression('');
      return;
    }
    if (key === '⌫') {
      setExpression((prev) => prev.slice(0, -1));
      return;
    }
    if (key === '=') {
      if (parseResult.ok) {
        const rounded = clampAndRound(parseResult.value, precision, allowNegative, min, max);
        setExpression(String(rounded));
      }
      return;
    }
    setExpression((prev) => prev + key);
  };

  const handleReferencePress = (refValue: number) => {
    setExpression((prev) => `${prev}${String(refValue)}`);
  };

  const handleApply = () => {
    if (!parseResult.ok) {
      return;
    }
    const finalValue = clampAndRound(parseResult.value, precision, allowNegative, min, max);
    onValueChange?.(finalValue);
    setCalcOpen(false);
  };

  const resolvedRightAddon = enableCalculator ? (
    <View style={styles.rightAddonRow}>
      {rightAddon ??
        (typeof resolvedSuffix === 'string' ? (
          <Typography variant="bodySm" color="baseContentMuted" tabularNums>
            {resolvedSuffix}
          </Typography>
        ) : (
          resolvedSuffix
        ))}
      <Pressable
        testID={testID ? `${testID}-calculator-trigger` : undefined}
        onPress={openCalculator}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={labels.openCalculator}
        accessibilityState={{ disabled }}
        style={({ pressed }) => [
          styles.calcTrigger,
          pressed && !disabled && styles.calcTriggerPressed,
          disabled && styles.calcTriggerDisabled,
        ]}
      >
        <Typography variant="label" color="primary">
          ÷
        </Typography>
      </Pressable>
    </View>
  ) : (
    rightAddon
  );

  const previewText = useMemo(() => {
    if (expression.trim().length === 0) {
      return `${labels.previewPrefix} ${previewFormatter(0)}`;
    }
    if (parseResult.ok) {
      const clamped = clampAndRound(parseResult.value, precision, allowNegative, min, max);
      return `${labels.previewPrefix} ${previewFormatter(clamped)}`;
    }
    if (parseResult.error === 'division_by_zero') {
      return labels.divisionByZero;
    }
    return labels.invalidExpression;
  }, [
    expression,
    labels.divisionByZero,
    labels.invalidExpression,
    labels.previewPrefix,
    parseResult,
    previewFormatter,
    precision,
    allowNegative,
    min,
    max,
  ]);

  const previewColor =
    expression.trim().length === 0 ? 'baseContentMuted' : parseResult.ok ? 'primary' : 'errorFocus';

  return (
    <>
      <NumberInput
        ref={ref}
        precision={precision}
        allowNegative={allowNegative}
        prefix={resolvedPrefix}
        suffix={enableCalculator ? undefined : resolvedSuffix}
        rightAddon={resolvedRightAddon}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        min={min}
        max={max}
        disabled={disabled}
        testID={testID}
        {...rest}
      />

      {enableCalculator ? (
        <BottomSheet
          visible={calcOpen}
          onClose={() => setCalcOpen(false)}
          title={labels.title}
          showCloseButton
          testID={testID ? `${testID}-calculator-sheet` : undefined}
          footer={
            <Button
              testID={testID ? `${testID}-calculator-apply` : undefined}
              variant="primary"
              fullWidth
              disabled={!parseResult.ok}
              onPress={handleApply}
            >
              {labels.apply}
            </Button>
          }
        >
          <View style={styles.display}>
            <Typography
              testID={testID ? `${testID}-calculator-expression` : undefined}
              variant="h3"
              color="baseContent"
              align="right"
              tabularNums
            >
              {expression || '0'}
            </Typography>
            <Typography
              testID={testID ? `${testID}-calculator-preview` : undefined}
              variant="bodySm"
              weight="medium"
              color={previewColor}
              align="right"
              tabularNums
              accessibilityLiveRegion="polite"
            >
              {previewText}
            </Typography>
          </View>

          {calculatorReferences && calculatorReferences.length > 0 ? (
            <View style={styles.referencesSection}>
              <Typography variant="caption" color="baseContentMuted">
                {labels.referencesTitle}
              </Typography>
              <ScrollRow gap="sm">
                {calculatorReferences.map((item) => (
                  <Chip
                    key={item.id}
                    testID={testID ? `${testID}-calc-ref-${item.id}` : undefined}
                    label={item.hint ? `${item.label} · ${item.hint}` : item.label}
                    variant="outline"
                    onPress={() => handleReferencePress(item.value)}
                  />
                ))}
              </ScrollRow>
            </View>
          ) : null}

          <View style={styles.keypad}>
            {KEYPAD_ROWS.map((row, rowIndex) => (
              <View key={`row-${rowIndex}`} style={styles.keypadRow}>
                {row.map((cell) => {
                  const isEquals = cell.key === '=';
                  const accessibilityLabel =
                    cell.key === 'C'
                      ? labels.clear
                      : cell.key === '⌫'
                        ? labels.backspace
                        : cell.label;

                  return (
                    <Pressable
                      key={cell.key}
                      testID={testID ? `${testID}-calc-key-${cell.key}` : undefined}
                      onPress={() => handleKeyPress(cell.key)}
                      accessibilityRole="button"
                      accessibilityLabel={accessibilityLabel}
                      style={({ pressed }) => [
                        styles.keyButton,
                        cell.kind === 'op' && styles.keyButtonOp,
                        cell.kind === 'action' && !isEquals && styles.keyButtonAction,
                        isEquals && styles.keyButtonEquals,
                        pressed && styles.keyButtonPressed,
                      ]}
                    >
                      <Typography
                        variant="h4"
                        color={
                          isEquals
                            ? 'primaryContent'
                            : cell.kind === 'op'
                              ? 'primary'
                              : 'baseContent'
                        }
                        style={{
                          fontFamily: theme.typography.fontFamily.medium,
                        }}
                      >
                        {cell.label}
                      </Typography>
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </View>
        </BottomSheet>
      ) : null}
    </>
  );
});
