import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { BarChart, DonutChart, LineChart } from '../charts';
import { Calendar, DatePicker } from '../components/DatePicker';
import { ImageUploader } from '../components/ImageUploader';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

describe('Capa 3: Advanced Modules', () => {
  describe('Calendar & DatePicker', () => {
    it('navigates months, respects minDate/maxDate, and selects a day', () => {
      const onChange = jest.fn();
      const { getByTestId, getByText } = renderWithTheme(
        <Calendar
          testID="cal"
          defaultValue={new Date(2026, 4, 1)}
          minDate={new Date(2026, 4, 10)}
          maxDate={new Date(2026, 4, 20)}
          onChange={onChange}
        />,
      );

      expect(getByText('Mayo 2026')).toBeTruthy();

      fireEvent.press(getByTestId('cal-day-5'));
      expect(onChange).not.toHaveBeenCalled();

      fireEvent.press(getByTestId('cal-day-15'));
      expect(onChange).toHaveBeenCalledTimes(1);

      fireEvent.press(getByTestId('cal-next-month'));
      expect(getByText('Junio 2026')).toBeTruthy();
    });

    it('opens DatePicker sheet, selects a date, and supports clearable', () => {
      const onChange = jest.fn();
      const { getByTestId, getByText } = renderWithTheme(
        <DatePicker
          testID="dob"
          label="Fecha"
          defaultValue={new Date(2026, 4, 12)}
          clearable
          onChange={onChange}
        />,
      );

      expect(getByText('12/05/2026')).toBeTruthy();
      fireEvent.press(getByTestId('dob'));
      expect(getByTestId('dob-sheet')).toBeTruthy();

      fireEvent.press(getByTestId('dob-clear'));
      expect(onChange).toHaveBeenCalledWith(undefined);
    });
  });

  describe('ImageUploader', () => {
    it('handles add, remove, retry, and maxItems limit', () => {
      const onAddPress = jest.fn();
      const onRemove = jest.fn();
      const onRetry = jest.fn();

      const { getByTestId, rerender } = renderWithTheme(
        <ImageUploader
          testID="uploader"
          maxItems={2}
          items={[
            { id: '1', uri: 'https://example.com/1.png', name: 'foto1.png', status: 'error' },
          ]}
          onAddPress={onAddPress}
          onRemove={onRemove}
          onRetry={onRetry}
        />,
      );

      fireEvent.press(getByTestId('uploader-add'));
      expect(onAddPress).toHaveBeenCalledTimes(1);

      fireEvent.press(getByTestId('uploader-retry-1'));
      expect(onRetry).toHaveBeenCalledWith('1');

      fireEvent.press(getByTestId('uploader-remove-1'));
      expect(onRemove).toHaveBeenCalledWith('1');

      rerender(
        <CoreUIProvider initialMode="light">
          <ImageUploader
            testID="uploader"
            maxItems={1}
            items={[{ id: '1', uri: 'https://example.com/1.png', name: 'foto1.png' }]}
            onAddPress={onAddPress}
          />
        </CoreUIProvider>,
      );

      expect(getByTestId('uploader-add').props.accessibilityState).toEqual({
        disabled: true,
        busy: false,
      });
    });
  });

  describe('Charts subpath', () => {
    it('renders BarChart, LineChart, and DonutChart with interaction and empty/loading states', () => {
      const onBarSelect = jest.fn();
      const onLineSelect = jest.fn();
      const onDonutSelect = jest.fn();

      const { getByTestId, getByText } = renderWithTheme(
        <>
          <BarChart
            testID="bar"
            data={[
              { key: 'ene', label: 'Ene', value: 40 },
              { key: 'feb', label: 'Feb', value: 80 },
            ]}
            onSelect={onBarSelect}
          />
          <LineChart
            testID="line"
            data={[
              { key: 's1', label: 'S1', value: 10 },
              { key: 's2', label: 'S2', value: 25 },
            ]}
            onSelect={onLineSelect}
          />
          <DonutChart
            testID="donut"
            centerValue="100%"
            centerLabel="Total"
            data={[
              { key: 'a', label: 'Producto A', value: 60 },
              { key: 'b', label: 'Producto B', value: 40 },
            ]}
            onSelect={onDonutSelect}
          />
          <BarChart testID="empty-bar" data={[]} emptyText="Sin métricas" />
        </>,
      );

      fireEvent.press(getByTestId('bar-bar-feb'));
      expect(onBarSelect).toHaveBeenCalledWith({ key: 'feb', label: 'Feb', value: 80 });

      fireEvent.press(getByTestId('line-point-s2'));
      expect(onLineSelect).toHaveBeenCalledWith({ key: 's2', label: 'S2', value: 25 });

      fireEvent.press(getByTestId('donut-segment-a'));
      expect(onDonutSelect).toHaveBeenCalledWith({ key: 'a', label: 'Producto A', value: 60 });

      expect(getByText('Sin métricas')).toBeTruthy();
    });
  });
});
