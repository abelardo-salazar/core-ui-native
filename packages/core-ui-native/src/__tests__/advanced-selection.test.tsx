import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { Combobox } from '../components/Combobox';
import { PickerField, Select } from '../components/Select';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

const COUNTRY_OPTIONS = [
  { value: 'mx', label: 'México', description: 'América del Norte', keywords: ['cdmx'] },
  { value: 'co', label: 'Colombia', description: 'América del Sur', keywords: ['bogota'] },
  { value: 'es', label: 'España', disabled: true },
] as const;

describe('Capa 3: Advanced Selection', () => {
  describe('Select & PickerField', () => {
    it('opens sheet, selects an option, and updates displayed value', () => {
      const onValueChange = jest.fn();
      const { getByTestId, getByText, queryByTestId } = renderWithTheme(
        <Select
          testID="country-select"
          label="País"
          options={COUNTRY_OPTIONS}
          onValueChange={onValueChange}
        />,
      );

      fireEvent.press(getByTestId('country-select'));
      expect(getByTestId('country-select-sheet')).toBeTruthy();

      fireEvent.press(getByTestId('country-select-option-es'));
      expect(onValueChange).not.toHaveBeenCalled();

      fireEvent.press(getByTestId('country-select-option-mx'));
      expect(onValueChange).toHaveBeenCalledWith('mx');
      expect(queryByTestId('country-select-sheet')).toBeNull();
      expect(getByText('México')).toBeTruthy();
    });

    it('renders empty state when options are empty and supports PickerField alias', () => {
      const { getByTestId, getByText } = renderWithTheme(
        <PickerField
          testID="empty-picker"
          label="Categoría"
          options={[]}
          emptyText="No hay categorías"
          errorText="Campo obligatorio"
        />,
      );

      expect(getByText('Campo obligatorio')).toBeTruthy();
      fireEvent.press(getByTestId('empty-picker'));
      expect(getByText('No hay categorías')).toBeTruthy();
    });
  });

  describe('Combobox', () => {
    it('filters options by query, handles empty results, and supports clearable', () => {
      const onValueChange = jest.fn();
      const { getByTestId, getByText, queryByTestId } = renderWithTheme(
        <Combobox
          testID="city-combo"
          label="Destino"
          options={COUNTRY_OPTIONS}
          defaultValue="mx"
          clearable
          onValueChange={onValueChange}
        />,
      );

      fireEvent.press(getByTestId('city-combo'));

      fireEvent.changeText(getByTestId('city-combo-search'), 'bogota');
      expect(getByText('Colombia')).toBeTruthy();
      expect(queryByTestId('city-combo-option-mx')).toBeNull();

      fireEvent.changeText(getByTestId('city-combo-search'), 'zzzz');
      expect(getByText('No se encontraron resultados')).toBeTruthy();

      fireEvent.press(getByTestId('city-combo-clear'));
      expect(onValueChange).toHaveBeenCalledWith(undefined);
    });
  });
});
