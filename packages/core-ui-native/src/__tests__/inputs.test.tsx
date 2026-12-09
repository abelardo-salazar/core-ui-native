import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { Input } from '../components/Input';
import { OTPInput } from '../components/OTPInput';
import { SearchBar } from '../components/SearchBar';
import { Textarea } from '../components/Textarea';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

describe('Capa 1: Text Inputs', () => {
  describe('Input', () => {
    it('renders label, helperText, and overrides helperText with errorText', () => {
      const { getByText, queryByText, rerender } = renderWithTheme(
        <Input
          label="Correo"
          helperText="Usa tu correo corporativo"
          placeholder="nombre@empresa.com"
        />,
      );

      expect(getByText('Correo')).toBeTruthy();
      expect(getByText('Usa tu correo corporativo')).toBeTruthy();

      rerender(
        <CoreUIProvider initialMode="light">
          <Input
            label="Correo"
            helperText="Usa tu correo corporativo"
            errorText="Correo inválido"
            placeholder="nombre@empresa.com"
          />
        </CoreUIProvider>,
      );

      expect(getByText('Correo inválido')).toBeTruthy();
      expect(queryByText('Usa tu correo corporativo')).toBeNull();
    });

    it('fires onChangeText and respects disabled state', () => {
      const onChangeText = jest.fn();
      const { getByPlaceholderText } = renderWithTheme(
        <Input placeholder="Nombre" onChangeText={onChangeText} />,
      );

      fireEvent.changeText(getByPlaceholderText('Nombre'), 'Abelardo');
      expect(onChangeText).toHaveBeenCalledWith('Abelardo');

      const disabledView = renderWithTheme(
        <Input placeholder="Bloqueado" disabled value="Solo lectura" />,
      );
      expect(disabledView.getByPlaceholderText('Bloqueado').props.editable).toBe(false);
    });
  });

  describe('Textarea', () => {
    it('renders multiline input and character counter when showCount and maxLength are set', () => {
      const { getByPlaceholderText, getByText } = renderWithTheme(
        <Textarea
          label="Descripción"
          placeholder="Escribe aquí"
          value="Hola"
          maxLength={100}
          showCount
        />,
      );

      expect(getByPlaceholderText('Escribe aquí').props.multiline).toBe(true);
      expect(getByText('4/100')).toBeTruthy();
    });
  });

  describe('SearchBar', () => {
    it('shows clear button only when value is non-empty and clears on press', () => {
      const onChangeText = jest.fn();
      const onClear = jest.fn();
      const { queryByLabelText, rerender } = renderWithTheme(
        <SearchBar value="" onChangeText={onChangeText} onClear={onClear} />,
      );

      expect(queryByLabelText('Limpiar búsqueda')).toBeNull();

      rerender(
        <CoreUIProvider initialMode="light">
          <SearchBar value="botón" onChangeText={onChangeText} onClear={onClear} />
        </CoreUIProvider>,
      );

      const clearBtn = queryByLabelText('Limpiar búsqueda');
      expect(clearBtn).toBeTruthy();
      fireEvent.press(clearBtn!);
      expect(onChangeText).toHaveBeenCalledWith('');
      expect(onClear).toHaveBeenCalledTimes(1);
    });
  });

  describe('OTPInput', () => {
    it('filters non-numeric input, truncates to length, and triggers onComplete', () => {
      const onChangeText = jest.fn();
      const onComplete = jest.fn();
      const { getByTestId } = renderWithTheme(
        <OTPInput
          testID="otp-input"
          length={4}
          value=""
          onChangeText={onChangeText}
          onComplete={onComplete}
        />,
      );

      fireEvent.changeText(getByTestId('otp-input'), '12a3456');
      expect(onChangeText).toHaveBeenCalledWith('1234');
      expect(onComplete).toHaveBeenCalledWith('1234');
    });
  });
});
