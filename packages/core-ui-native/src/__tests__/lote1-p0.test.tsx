import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AreaChart, BarChart, Sparkline } from '../charts';
import { CurrencyInput } from '../components/CurrencyInput';
import { IconBadge } from '../components/IconBadge';
import { NumberInput } from '../components/NumberInput';
import { Slider } from '../components/Slider';
import { Typography } from '../components/Typography';
import { CoreUIProvider } from '../theme/CoreUIProvider';
import { darkColors, lightColors } from '../tokens/theme';

function flattenStyle(style: unknown): Record<string, unknown> {
  if (!style) return {};
  if (Array.isArray(style)) {
    return Object.assign({}, ...style.map(flattenStyle));
  }
  return typeof style === 'object' ? (style as Record<string, unknown>) : {};
}

function renderWithMode(ui: React.ReactElement, mode: 'light' | 'dark' = 'light') {
  return render(<CoreUIProvider initialMode={mode}>{ui}</CoreUIProvider>);
}

describe('Lote 1 (P0)', () => {
  describe('Typography overline/kicker & tabularNums', () => {
    it('renders overline and kicker with uppercase textTransform and wide letterSpacing', () => {
      const { getByText } = renderWithMode(
        <>
          <Typography variant="overline">Resumen</Typography>
          <Typography variant="kicker">Destacado</Typography>
        </>,
      );

      const overlineStyle = flattenStyle(getByText('Resumen').props.style);
      const kickerStyle = flattenStyle(getByText('Destacado').props.style);

      expect(overlineStyle.textTransform).toBe('uppercase');
      expect(overlineStyle.letterSpacing).toBeGreaterThanOrEqual(1);
      expect(kickerStyle.textTransform).toBe('uppercase');
      expect(kickerStyle.letterSpacing).toBeGreaterThanOrEqual(1);
    });

    it('applies tabular-nums when tabularNums is true', () => {
      const { getByText } = renderWithMode(<Typography tabularNums>1234.56</Typography>);
      const numStyle = flattenStyle(getByText('1234.56').props.style);
      expect(numStyle.fontVariant).toEqual(['tabular-nums']);
    });
  });

  describe('IconBadge', () => {
    it('renders soft and solid variants in light and dark modes with proper sizes', () => {
      const light = renderWithMode(
        <IconBadge testID="ib-soft" size="lg" variant="soft" tone="primary" icon="★" />,
        'light',
      );
      const softStyle = flattenStyle(light.getByTestId('ib-soft').props.style);
      expect(softStyle.width).toBe(48);
      expect(softStyle.height).toBe(48);
      expect(softStyle.backgroundColor).toBe(lightColors.base200);
      expect(softStyle.borderColor).toBe(lightColors.primary);

      const dark = renderWithMode(
        <IconBadge
          testID="ib-solid"
          size="sm"
          variant="solid"
          tone="success"
          accessibilityLabel="Completado"
          icon="✓"
        />,
        'dark',
      );
      const solidStyle = flattenStyle(dark.getByTestId('ib-solid').props.style);
      expect(solidStyle.width).toBe(32);
      expect(solidStyle.backgroundColor).toBe(darkColors.success);
      expect(dark.getByTestId('ib-solid').props.accessibilityLabel).toBe('Completado');
    });

    it('passes resolved AA icon color and size to render function', () => {
      const renderIcon = jest.fn(() => null);
      renderWithMode(<IconBadge size="md" variant="solid" tone="info" icon={renderIcon} />, 'light');
      expect(renderIcon).toHaveBeenCalledWith({
        color: lightColors.infoContent,
        size: 20,
      });
    });
  });

  describe('NumberInput & CurrencyInput', () => {
    it('normalizes comma decimal separator, enforces decimal-pad and tabular-nums', () => {
      const onValueChange = jest.fn();
      const { getByTestId } = renderWithMode(
        <NumberInput
          testID="num"
          label="Cantidad"
          precision={2}
          onValueChange={onValueChange}
        />,
      );

      const input = getByTestId('num');
      expect(input.props.keyboardType).toBe('decimal-pad');
      expect(flattenStyle(input.props.style).fontVariant).toEqual(['tabular-nums']);

      fireEvent.changeText(input, '12,345');
      expect(onValueChange).toHaveBeenCalledWith(12.34);
    });

    it('clamps min/max on blur and renders helperText/errorText/disabled states', () => {
      const onValueChange = jest.fn();
      const { getByTestId, getByText } = renderWithMode(
        <NumberInput
          testID="num-clamp"
          label="Porcentaje"
          min={0}
          max={100}
          precision={0}
          helperText="Entre 0 y 100"
          onValueChange={onValueChange}
        />,
      );

      expect(getByText('Entre 0 y 100')).toBeTruthy();
      const input = getByTestId('num-clamp');
      fireEvent.changeText(input, '150');
      fireEvent(input, 'blur');
      expect(onValueChange).toHaveBeenLastCalledWith(100);

      const errored = renderWithMode(
        <CurrencyInput
          testID="currency"
          label="Monto"
          currencySymbol="$"
          currencyCode="USD"
          errorText="Monto inválido"
          disabled
        />,
        'dark',
      );
      expect(errored.getByText('$')).toBeTruthy();
      expect(errored.getByText('USD')).toBeTruthy();
      expect(errored.getByText('Monto inválido')).toBeTruthy();
      expect(errored.getByTestId('currency').props.editable).toBe(false);
    });
  });

  describe('Slider', () => {
    it('exposes WCAG adjustable semantics, 44pt touch target, and handles increment/decrement actions', () => {
      const onValueChange = jest.fn();
      const { getByTestId, getByText } = renderWithMode(
        <Slider
          testID="slider"
          label="Volumen"
          value={50}
          min={0}
          max={100}
          step={10}
          showValue
          valueFormatter={(v) => `${v}%`}
          onValueChange={onValueChange}
        />,
      );

      expect(getByText('Volumen')).toBeTruthy();
      expect(getByText('50%')).toBeTruthy();

      const slider = getByTestId('slider');
      expect(slider.props.accessibilityRole).toBe('adjustable');
      expect(slider.props.accessibilityValue).toEqual({
        min: 0,
        max: 100,
        now: 50,
        text: '50%',
      });
      expect(flattenStyle(slider.props.style).minHeight).toBe(44);
      expect(slider.props.accessibilityActions).toEqual([
        { name: 'increment', label: 'Aumentar' },
        { name: 'decrement', label: 'Disminuir' },
      ]);

      fireEvent(slider, 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
      expect(onValueChange).toHaveBeenCalledWith(60);

      fireEvent(slider, 'accessibilityAction', { nativeEvent: { actionName: 'decrement' } });
      expect(onValueChange).toHaveBeenCalledWith(40);
    });

    it('blocks accessibility actions when disabled', () => {
      const onValueChange = jest.fn();
      const { getByTestId } = renderWithMode(
        <Slider testID="slider-dis" value={50} disabled onValueChange={onValueChange} />,
        'dark',
      );
      const slider = getByTestId('slider-dis');
      expect(slider.props.accessibilityState).toEqual({ disabled: true });
      expect(slider.props.accessibilityActions).toBeUndefined();
      fireEvent(slider, 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
      expect(onValueChange).not.toHaveBeenCalled();
    });
  });

  describe('Charts (AreaChart, Sparkline, BarChart tooltip)', () => {
    const sampleData = [
      { key: 'jan', label: 'Ene', value: 100 },
      { key: 'feb', label: 'Feb', value: 250 },
      { key: 'mar', label: 'Mar', value: 180 },
    ];

    it('shows interactive tooltip readout on touch in BarChart and AreaChart', () => {
      const bar = renderWithMode(
        <BarChart testID="bar" data={sampleData} valueFormatter={(v) => `$${v}`} />,
      );
      expect(bar.queryByTestId('bar-selected')).toBeNull();
      fireEvent.press(bar.getByTestId('bar-bar-feb'));
      expect(bar.getByTestId('bar-selected').props.accessibilityLabel).toBe('Feb: $250');

      const area = renderWithMode(
        <AreaChart testID="area" data={sampleData} valueFormatter={(v) => `$${v}`} />,
        'dark',
      );
      expect(area.queryByTestId('area-selected')).toBeNull();
      fireEvent.press(area.getByTestId('area-point-mar'));
      expect(area.getByTestId('area-selected').props.accessibilityLabel).toBe('Mar: $180');
    });

    it('renders Sparkline cleanly for multi-point, single-point, and empty data', () => {
      const { getByTestId } = renderWithMode(
        <>
          <Sparkline testID="sp-multi" data={[10, 20, 15, 30]} showEndDot />
          <Sparkline testID="sp-single" data={[42]} />
          <Sparkline testID="sp-empty" data={[]} />
        </>,
      );

      expect(getByTestId('sp-multi').props.accessibilityRole).toBe('image');
      expect(getByTestId('sp-multi-end-dot')).toBeTruthy();
      expect(getByTestId('sp-single-end-dot')).toBeTruthy();
      expect(getByTestId('sp-empty')).toBeTruthy();
    });
  });
});
