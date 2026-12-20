import React from 'react';
import { act, fireEvent, render } from '@testing-library/react-native';

import {
  CopyButton,
  CurrencyInput,
  evaluateArithmeticExpression,
  FilterBar,
  SegmentedBar,
  StackedProgress,
  StateBoundary,
  Typography,
} from '../index';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function flattenStyle(style: unknown): Record<string, unknown> {
  if (!style) return {};
  if (typeof style === 'function') {
    return flattenStyle(style({ pressed: false }));
  }
  if (Array.isArray(style)) {
    return Object.assign({}, ...style.map(flattenStyle));
  }
  return typeof style === 'object' ? (style as Record<string, unknown>) : {};
}

function renderWithMode(ui: React.ReactElement, mode: 'light' | 'dark' = 'light') {
  return render(<CoreUIProvider initialMode={mode}>{ui}</CoreUIProvider>);
}

describe('Financial & Productivity Patterns (P0 / P1)', () => {
  describe('evaluateArithmeticExpression', () => {
    it('evaluates basic arithmetic, Unicode operators, parentheses, decimals and unary minus', () => {
      expect(evaluateArithmeticExpression('2 + 3 * 4')).toEqual({ ok: true, value: 14 });
      expect(evaluateArithmeticExpression('(2 + 3) × 4')).toEqual({ ok: true, value: 20 });
      expect(evaluateArithmeticExpression('10 ÷ 4')).toEqual({ ok: true, value: 2.5 });
      expect(evaluateArithmeticExpression('1,5 + 2.25')).toEqual({ ok: true, value: 3.75 });
      expect(evaluateArithmeticExpression('-5 + 8')).toEqual({ ok: true, value: 3 });
      expect(evaluateArithmeticExpression('-(2 + 3)')).toEqual({ ok: true, value: -5 });
    });

    it('handles empty input, division by zero and syntax errors', () => {
      expect(evaluateArithmeticExpression('   ')).toEqual({ ok: false, error: 'empty' });
      expect(evaluateArithmeticExpression('10 / 0')).toEqual({
        ok: false,
        error: 'division_by_zero',
      });
      expect(evaluateArithmeticExpression('10 ÷ (2 - 2)')).toEqual({
        ok: false,
        error: 'division_by_zero',
      });
      expect(evaluateArithmeticExpression('2 + * 3')).toEqual({ ok: false, error: 'syntax' });
      expect(evaluateArithmeticExpression('(2 + 3')).toEqual({ ok: false, error: 'syntax' });
    });
  });

  describe('CurrencyInput calculator', () => {
    it('does not render calculator trigger when enableCalculator is false', () => {
      const { queryByTestId } = renderWithMode(
        <CurrencyInput testID="amount" label="Monto" value={10} onValueChange={jest.fn()} />,
      );
      expect(queryByTestId('amount-calculator-trigger')).toBeNull();
    });

    it('opens calculator bottom sheet, shows live preview, inserts references and applies result', () => {
      const onValueChange = jest.fn();
      const { getByTestId, getByText } = renderWithMode(
        <CurrencyInput
          testID="amount"
          label="Monto"
          value={null}
          onValueChange={onValueChange}
          enableCalculator
          calculatorReferences={[
            { id: 'iva', label: 'IVA', value: 16, hint: '16%' },
          ]}
          calculatorLabels={{
            openCalculator: 'Calcular monto',
            divisionByZero: 'División inválida',
          }}
          formatPreview={(val) => `Bs ${val.toFixed(2)}`}
        />,
      );

      const trigger = getByTestId('amount-calculator-trigger');
      const triggerStyle = flattenStyle(trigger.props.style);
      expect(triggerStyle.minWidth).toBe(44);
      expect(triggerStyle.minHeight).toBe(44);

      fireEvent.press(trigger);
      const preview = getByTestId('amount-calculator-preview');
      expect(preview.props.accessibilityLiveRegion).toBe('polite');

      fireEvent.press(getByTestId('amount-calc-key-1'));
      fireEvent.press(getByTestId('amount-calc-key-0'));
      fireEvent.press(getByTestId('amount-calc-key-0'));
      fireEvent.press(getByTestId('amount-calc-key-+'));
      fireEvent.press(getByTestId('amount-calc-ref-iva'));

      expect(getByText('= Bs 116.00')).toBeTruthy();

      fireEvent.press(getByTestId('amount-calculator-apply'));
      expect(onValueChange).toHaveBeenCalledWith(116);
    });

    it('displays division by zero message and disables apply button', () => {
      const { getByTestId, getByText } = renderWithMode(
        <CurrencyInput
          testID="amount"
          label="Monto"
          enableCalculator
          calculatorLabels={{ divisionByZero: 'No divisible por 0' }}
        />,
      );

      fireEvent.press(getByTestId('amount-calculator-trigger'));
      fireEvent.press(getByTestId('amount-calc-key-5'));
      fireEvent.press(getByTestId('amount-calc-key-÷'));
      fireEvent.press(getByTestId('amount-calc-key-0'));

      expect(getByText('No divisible por 0')).toBeTruthy();
      expect(getByTestId('amount-calculator-apply').props.accessibilityState.disabled).toBe(true);
    });
  });

  describe('StateBoundary', () => {
    it('renders ready, loading, empty, error with retry and offline with banner + children', () => {
      const onRetry = jest.fn();

      const ready = renderWithMode(
        <StateBoundary status="ready" testID="sb">
          <Typography>Contenido listo</Typography>
        </StateBoundary>,
      );
      expect(ready.getByText('Contenido listo')).toBeTruthy();

      const loading = renderWithMode(<StateBoundary status="loading" testID="sb" />);
      expect(loading.getByTestId('sb-loading')).toBeTruthy();

      const empty = renderWithMode(
        <StateBoundary status="empty" testID="sb" emptyTitle="Sin movimientos" />,
      );
      expect(empty.getByText('Sin movimientos')).toBeTruthy();

      const error = renderWithMode(
        <StateBoundary
          status="error"
          testID="sb"
          errorTitle="Falló la carga"
          onRetry={onRetry}
        />,
      );
      expect(error.getByText('Falló la carga')).toBeTruthy();
      fireEvent.press(error.getByText('Reintentar'));
      expect(onRetry).toHaveBeenCalledTimes(1);

      const offline = renderWithMode(
        <StateBoundary status="offline" testID="sb" offlineMessage="Modo sin conexión">
          <Typography>Datos en caché</Typography>
        </StateBoundary>,
      );
      expect(offline.getByText('Modo sin conexión')).toBeTruthy();
      expect(offline.getByText('Datos en caché')).toBeTruthy();
    });
  });

  describe('SegmentedBar', () => {
    it('renders segments, legend and percentages safely', () => {
      const { getByTestId, getByText } = renderWithMode(
        <SegmentedBar
          testID="budget"
          showPercentages
          segments={[
            { id: 'food', label: 'Comida', value: 60, tone: 'primary', formattedValue: '$60' },
            { id: 'rent', label: 'Renta', value: 40, tone: 'secondary', formattedValue: '$40' },
          ]}
        />,
      );

      expect(getByTestId('budget-segment-food')).toBeTruthy();
      expect(getByTestId('budget-segment-rent')).toBeTruthy();
      expect(getByText('Comida')).toBeTruthy();
      expect(getByText('$60 · 60%')).toBeTruthy();
      expect(getByText('$40 · 40%')).toBeTruthy();
      expect(StackedProgress).toBe(SegmentedBar);
    });

    it('renders safely when total is zero', () => {
      const { getByTestId, queryByTestId } = renderWithMode(
        <SegmentedBar
          testID="empty-bar"
          segments={[{ id: 'a', label: 'A', value: 0, tone: 'info' }]}
        />,
      );
      expect(getByTestId('empty-bar-track')).toBeTruthy();
      expect(queryByTestId('empty-bar-segment-a')).toBeNull();
    });
  });

  describe('FilterBar', () => {
    it('renders search bar, chips, handles toggle/dismiss and clear all', () => {
      const onSearchChange = jest.fn();
      const onFilterPress = jest.fn();
      const onFilterDismiss = jest.fn();
      const onClearAll = jest.fn();

      const { getByTestId } = renderWithMode(
        <FilterBar
          testID="fb"
          searchValue="cafe"
          onSearchChange={onSearchChange}
          onFilterPress={onFilterPress}
          onFilterDismiss={onFilterDismiss}
          onClearAll={onClearAll}
          filters={[
            { id: 'all', label: 'Todos', selected: true },
            { id: 'income', label: 'Ingresos', dismissible: true },
          ]}
        />,
      );

      fireEvent.changeText(getByTestId('fb-search'), 'pan');
      expect(onSearchChange).toHaveBeenCalledWith('pan');

      fireEvent.press(getByTestId('fb-chip-all'));
      expect(onFilterPress).toHaveBeenCalledWith('all');

      fireEvent.press(getByTestId('fb-clear'));
      expect(onClearAll).toHaveBeenCalledTimes(1);
    });
  });

  describe('CopyButton', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('calls onCopy, switches to copied state, and resets after duration', async () => {
      const onCopy = jest.fn();
      const { getByTestId, getByText } = renderWithMode(
        <CopyButton
          testID="copy"
          value="0102-0304-05"
          onCopy={onCopy}
          label="Copiar cuenta"
          copiedLabel="Copiado"
          copiedDurationMs={1500}
        />,
      );

      expect(getByText('Copiar cuenta')).toBeTruthy();

      await act(async () => {
        fireEvent.press(getByTestId('copy'));
      });

      expect(onCopy).toHaveBeenCalledWith('0102-0304-05');
      expect(getByText('Copiado')).toBeTruthy();
      expect(getByText('✓')).toBeTruthy();

      act(() => {
        jest.advanceTimersByTime(1500);
      });

      expect(getByText('Copiar cuenta')).toBeTruthy();
    });
  });
});
