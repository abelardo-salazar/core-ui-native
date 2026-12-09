import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { Button } from '../components/Button';
import { Chip } from '../components/Chip';
import { QuantityStepper } from '../components/QuantityStepper';
import { Toggle, ToggleGroup, ToggleGroupItem } from '../components/Toggle';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

describe('Capa 1: Actions & Basic Selection', () => {
  describe('Button', () => {
    it('calls onPress when enabled and blocks when disabled or loading', () => {
      const onPress = jest.fn();
      const { getByTestId } = renderWithTheme(
        <Button testID="save-btn" onPress={onPress}>
          Guardar
        </Button>,
      );

      fireEvent.press(getByTestId('save-btn'));
      expect(onPress).toHaveBeenCalledTimes(1);

      const disabledView = renderWithTheme(
        <Button testID="disabled-btn" onPress={jest.fn()} disabled>
          Guardar
        </Button>,
      );
      expect(disabledView.getByTestId('disabled-btn').props.accessibilityState).toEqual(
        expect.objectContaining({ disabled: true, busy: false }),
      );

      const loadingView = renderWithTheme(
        <Button testID="loading-btn" onPress={jest.fn()} loading>
          Guardar
        </Button>,
      );
      expect(loadingView.getByTestId('loading-btn').props.accessibilityState).toEqual(
        expect.objectContaining({ disabled: true, busy: true }),
      );
    });
  });

  describe('Chip', () => {
    it('supports selection and dismiss actions with accessible labels', () => {
      const onPress = jest.fn();
      const onDismiss = jest.fn();
      const { getByLabelText, getByText } = renderWithTheme(
        <Chip label="React Native" selected onPress={onPress} onDismiss={onDismiss} />,
      );

      fireEvent.press(getByText('React Native'));
      expect(onPress).toHaveBeenCalledTimes(1);

      const dismissButton = getByLabelText('Eliminar React Native');
      fireEvent.press(dismissButton);
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });
  });

  describe('Toggle and ToggleGroup', () => {
    it('toggles uncontrolled state and exposes selected accessibilityState', () => {
      const onPressedChange = jest.fn();
      const { getByTestId, getByText } = renderWithTheme(
        <Toggle testID="bold-toggle" defaultPressed={false} onPressedChange={onPressedChange}>
          Negrita
        </Toggle>,
      );

      expect(getByTestId('bold-toggle').props.accessibilityState).toEqual(
        expect.objectContaining({ selected: false }),
      );

      fireEvent.press(getByText('Negrita'));
      expect(onPressedChange).toHaveBeenCalledWith(true);
      expect(getByTestId('bold-toggle').props.accessibilityState).toEqual(
        expect.objectContaining({ selected: true }),
      );
    });

    it('handles single and multiple selection in ToggleGroup', () => {
      const onSingleChange = jest.fn();
      const { getByText } = renderWithTheme(
        <ToggleGroup type="single" defaultValue="a" onValueChange={onSingleChange}>
          <ToggleGroupItem value="a">Opción A</ToggleGroupItem>
          <ToggleGroupItem value="b">Opción B</ToggleGroupItem>
        </ToggleGroup>,
      );

      fireEvent.press(getByText('Opción B'));
      expect(onSingleChange).toHaveBeenCalledWith('b');

      const onMultiChange = jest.fn();
      const multi = renderWithTheme(
        <ToggleGroup type="multiple" defaultValue={['x']} onValueChange={onMultiChange}>
          <ToggleGroupItem value="x">Filtro X</ToggleGroupItem>
          <ToggleGroupItem value="y">Filtro Y</ToggleGroupItem>
        </ToggleGroup>,
      );

      fireEvent.press(multi.getByText('Filtro Y'));
      expect(onMultiChange).toHaveBeenCalledWith(['x', 'y']);
    });
  });

  describe('QuantityStepper', () => {
    it('increments and decrements within [min, max] bounds', () => {
      const onValueChange = jest.fn();
      const { getByLabelText, rerender } = renderWithTheme(
        <QuantityStepper value={1} min={0} max={2} onValueChange={onValueChange} />,
      );

      expect(getByLabelText('Cantidad').props.accessibilityValue).toEqual({
        min: 0,
        max: 2,
        now: 1,
      });

      fireEvent.press(getByLabelText('Aumentar cantidad'));
      expect(onValueChange).toHaveBeenCalledWith(2);

      fireEvent.press(getByLabelText('Disminuir cantidad'));
      expect(onValueChange).toHaveBeenCalledWith(0);

      rerender(
        <CoreUIProvider initialMode="light">
          <QuantityStepper value={2} min={0} max={2} onValueChange={onValueChange} />
        </CoreUIProvider>,
      );
      fireEvent.press(getByLabelText('Aumentar cantidad'));
      expect(onValueChange).toHaveBeenCalledTimes(2);
    });
  });
});
