import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { Checkbox, CheckboxField } from '../components/Checkbox';
import { RadioGroup, RadioItem } from '../components/RadioGroup';
import { SelectionField } from '../components/SelectionField';
import { Switch, SwitchField } from '../components/Switch';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

describe('Capa 1: Selection & Form Controls', () => {
  describe('Checkbox and CheckboxField', () => {
    it('toggles uncontrolled state and exposes indeterminate mixed state', () => {
      const onCheckedChange = jest.fn();
      const { getByTestId } = renderWithTheme(
        <Checkbox
          testID="cb"
          defaultChecked={false}
          onCheckedChange={onCheckedChange}
          accessibilityLabel="Aceptar términos"
        />,
      );

      const cb = getByTestId('cb');
      expect(cb.props.accessibilityState).toEqual(
        expect.objectContaining({ checked: false, disabled: false }),
      );

      fireEvent.press(cb);
      expect(onCheckedChange).toHaveBeenCalledWith(true);

      const mixed = renderWithTheme(
        <Checkbox testID="cb-mixed" indeterminate accessibilityLabel="Seleccionar todos" />,
      );
      expect(mixed.getByTestId('cb-mixed').props.accessibilityState).toEqual(
        expect.objectContaining({ checked: 'mixed' }),
      );
    });

    it('renders CheckboxField with label, description, and errorText', () => {
      const onCheckedChange = jest.fn();
      const { getByText, getByTestId } = renderWithTheme(
        <CheckboxField
          testID="cb-field"
          label="Recibir novedades"
          description="Máximo un correo al mes"
          errorText="Debes aceptar para continuar"
          onCheckedChange={onCheckedChange}
        />,
      );

      expect(getByText('Recibir novedades')).toBeTruthy();
      expect(getByText('Máximo un correo al mes')).toBeTruthy();
      expect(getByText('Debes aceptar para continuar')).toBeTruthy();

      fireEvent.press(getByTestId('cb-field'));
      expect(onCheckedChange).toHaveBeenCalledWith(true);
    });
  });

  describe('RadioGroup and RadioItem', () => {
    it('selects options exclusively and respects disabled state', () => {
      const onValueChange = jest.fn();
      const { getByText, getByTestId } = renderWithTheme(
        <RadioGroup label="Plan" defaultValue="free" onValueChange={onValueChange}>
          <RadioItem testID="radio-free" value="free" label="Gratis" />
          <RadioItem testID="radio-pro" value="pro" label="Profesional" />
          <RadioItem testID="radio-ent" value="ent" label="Empresa" disabled />
        </RadioGroup>,
      );

      expect(getByTestId('radio-free').props.accessibilityState).toEqual(
        expect.objectContaining({ checked: true, disabled: false }),
      );

      fireEvent.press(getByText('Profesional'));
      expect(onValueChange).toHaveBeenCalledWith('pro');

      fireEvent.press(getByText('Empresa'));
      expect(onValueChange).toHaveBeenCalledTimes(1);
    });
  });

  describe('Switch and SwitchField', () => {
    it('toggles switch state and exposes switch accessibilityState', () => {
      const onCheckedChange = jest.fn();
      const { getByTestId } = renderWithTheme(
        <Switch
          testID="sw"
          defaultChecked={false}
          onCheckedChange={onCheckedChange}
          accessibilityLabel="Notificaciones"
        />,
      );

      fireEvent.press(getByTestId('sw'));
      expect(onCheckedChange).toHaveBeenCalledWith(true);
      expect(getByTestId('sw').props.accessibilityState).toEqual(
        expect.objectContaining({ checked: true, disabled: false }),
      );

      const fieldOnChange = jest.fn();
      const field = renderWithTheme(
        <SwitchField
          testID="sw-field"
          label="Modo compacto"
          defaultChecked
          onCheckedChange={fieldOnChange}
        />,
      );
      fireEvent.press(field.getByTestId('sw-field'));
      expect(fieldOnChange).toHaveBeenCalledWith(false);
    });
  });

  describe('SelectionField', () => {
    it('renders placeholder or value, handles press, and respects loading/disabled', () => {
      const onPress = jest.fn();
      const { getByText, getByTestId, rerender } = renderWithTheme(
        <SelectionField testID="sel" label="País" placeholder="Elige un país" onPress={onPress} />,
      );

      expect(getByText('Elige un país')).toBeTruthy();
      fireEvent.press(getByTestId('sel'));
      expect(onPress).toHaveBeenCalledTimes(1);

      rerender(
        <CoreUIProvider initialMode="light">
          <SelectionField testID="sel" label="País" value="México" loading onPress={onPress} />
        </CoreUIProvider>,
      );
      expect(getByText('México')).toBeTruthy();
      expect(getByTestId('sel').props.accessibilityState).toEqual(
        expect.objectContaining({ disabled: true, busy: true }),
      );
    });
  });
});
