import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import {
  DEFAULT_QUICK_DATE_PRESETS,
  QuickDateInput,
  type QuickDatePreset,
} from '../components/DatePicker';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

const REF_DATE = new Date(2026, 4, 15, 14, 30); // May 15, 2026
const TODAY = new Date(2026, 4, 15);
const YESTERDAY = new Date(2026, 4, 14);
const CUSTOM_DATE = new Date(2026, 4, 10);

describe('QuickDateInput', () => {
  it('renders default presets (Hoy, Ayer, Otra...) and hides DatePicker when selecting presets', () => {
    const onChange = jest.fn();
    const { getByTestId, queryByTestId, getByText } = renderWithTheme(
      <QuickDateInput testID="qdi" label="Fecha" referenceDate={REF_DATE} onChange={onChange} />,
    );

    expect(DEFAULT_QUICK_DATE_PRESETS).toHaveLength(2);
    expect(getByText('Hoy')).toBeTruthy();
    expect(getByText('Ayer')).toBeTruthy();
    expect(getByText('Otra...')).toBeTruthy();
    expect(queryByTestId('qdi-datepicker')).toBeNull();

    fireEvent.press(getByTestId('qdi-preset-today'));
    expect(onChange).toHaveBeenLastCalledWith(TODAY);
    expect(getByTestId('qdi-preset-today').props['aria-checked']).toBe(true);
    expect(queryByTestId('qdi-datepicker')).toBeNull();

    fireEvent.press(getByTestId('qdi-preset-yesterday'));
    expect(onChange).toHaveBeenLastCalledWith(YESTERDAY);
    expect(getByTestId('qdi-preset-yesterday').props['aria-checked']).toBe(true);
    expect(queryByTestId('qdi-datepicker')).toBeNull();
  });

  it('shows DatePicker when Otra... is selected and forwards date selection', () => {
    const onChange = jest.fn();
    const { getByTestId, queryByTestId } = renderWithTheme(
      <QuickDateInput
        testID="qdi-other"
        label="Fecha de gasto"
        referenceDate={REF_DATE}
        onChange={onChange}
      />,
    );

    expect(queryByTestId('qdi-other-datepicker')).toBeNull();

    fireEvent.press(getByTestId('qdi-other-preset-other'));
    expect(getByTestId('qdi-other-preset-other').props['aria-checked']).toBe(true);
    expect(getByTestId('qdi-other-datepicker')).toBeTruthy();

    fireEvent.press(getByTestId('qdi-other-datepicker'));
    fireEvent.press(getByTestId('qdi-other-datepicker-calendar-day-10'));
    expect(onChange).toHaveBeenCalledTimes(1);
    const pickedDate = onChange.mock.calls[0][0] as Date;
    expect(pickedDate.getDate()).toBe(10);
  });

  it('shows DatePicker immediately when initial value does not match any preset', () => {
    const { getByTestId } = renderWithTheme(
      <QuickDateInput
        testID="qdi-custom-init"
        label="Fecha"
        referenceDate={REF_DATE}
        defaultValue={CUSTOM_DATE}
      />,
    );

    expect(getByTestId('qdi-custom-init-preset-other').props['aria-checked']).toBe(true);
    expect(getByTestId('qdi-custom-init-datepicker')).toBeTruthy();
  });

  it('selects matching preset and hides DatePicker when initial value matches a preset', () => {
    const { getByTestId, queryByTestId } = renderWithTheme(
      <QuickDateInput
        testID="qdi-match"
        label="Fecha"
        referenceDate={REF_DATE}
        defaultValue={new Date(2026, 4, 14, 23, 59)}
      />,
    );

    expect(getByTestId('qdi-match-preset-yesterday').props['aria-checked']).toBe(true);
    expect(getByTestId('qdi-match-preset-other').props['aria-checked']).toBe(false);
    expect(queryByTestId('qdi-match-datepicker')).toBeNull();
  });

  it('supports custom presets in controlled and uncontrolled modes', () => {
    const customPresets: QuickDatePreset[] = [
      {
        key: 'today',
        label: 'Hoy',
        getDate: (ref) => new Date(ref.getFullYear(), ref.getMonth(), ref.getDate()),
      },
      {
        key: 'next-week',
        label: '+7 días',
        getDate: (ref) => new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() + 7),
      },
    ];

    const onChange = jest.fn();
    const { getByTestId } = renderWithTheme(
      <QuickDateInput
        testID="qdi-controlled"
        label="Vencimiento"
        presets={customPresets}
        referenceDate={REF_DATE}
        value={TODAY}
        onChange={onChange}
      />,
    );

    expect(getByTestId('qdi-controlled-preset-today').props['aria-checked']).toBe(true);
    fireEvent.press(getByTestId('qdi-controlled-preset-next-week'));
    expect(onChange).toHaveBeenCalledWith(new Date(2026, 4, 22));
    // Controlled value stays TODAY until parent updates it
    expect(getByTestId('qdi-controlled-preset-today').props['aria-checked']).toBe(true);
  });

  it('exposes radiogroup, radio, aria-labelledby, roving tabIndex, and keyboard navigation', () => {
    const onChange = jest.fn();
    const { getByTestId, getByText } = renderWithTheme(
      <QuickDateInput
        testID="qdi-a11y"
        label="Fecha de pago"
        referenceDate={REF_DATE}
        defaultValue={TODAY}
        onChange={onChange}
      />,
    );

    const group = getByTestId('qdi-a11y');
    const label = getByText('Fecha de pago');

    expect(group.props.role).toBe('radiogroup');
    expect(group.props.accessibilityRole).toBe('radiogroup');
    expect(group.props['aria-labelledby']).toBe(label.props.nativeID);

    const today = getByTestId('qdi-a11y-preset-today');
    const yesterday = getByTestId('qdi-a11y-preset-yesterday');
    const other = getByTestId('qdi-a11y-preset-other');

    expect(today.props.role).toBe('radio');
    expect(today.props['aria-checked']).toBe(true);
    expect(today.props.tabIndex).toBe(0);

    expect(yesterday.props.role).toBe('radio');
    expect(yesterday.props['aria-checked']).toBe(false);
    expect(yesterday.props.tabIndex).toBe(-1);

    fireEvent(today, 'keyDown', { key: 'ArrowRight', preventDefault: jest.fn() });
    expect(onChange).toHaveBeenLastCalledWith(YESTERDAY);

    fireEvent(yesterday, 'keyDown', { key: 'End', preventDefault: jest.fn() });
    expect(getByTestId('qdi-a11y-datepicker')).toBeTruthy();

    fireEvent(other, 'keyDown', { key: 'Home', preventDefault: jest.fn() });
    expect(onChange).toHaveBeenLastCalledWith(TODAY);

    fireEvent(today, 'keyDown', { key: 'ArrowLeft', preventDefault: jest.fn() });
    expect(getByTestId('qdi-a11y-datepicker')).toBeTruthy();
  });

  it('disables out-of-range presets, individually disabled presets, and the whole component', () => {
    const onChange = jest.fn();
    const presets: QuickDatePreset[] = [
      {
        key: 'today',
        label: 'Hoy',
        getDate: (ref) => new Date(ref.getFullYear(), ref.getMonth(), ref.getDate()),
      },
      {
        key: 'yesterday',
        label: 'Ayer',
        getDate: (ref) => new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - 1),
      },
      {
        key: 'manual-disabled',
        label: 'Mañana',
        getDate: (ref) => new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() + 1),
        disabled: true,
      },
    ];

    const { getByTestId } = renderWithTheme(
      <QuickDateInput
        testID="qdi-range"
        label="Fecha"
        presets={presets}
        referenceDate={REF_DATE}
        minDate={TODAY}
        onChange={onChange}
      />,
    );

    expect(getByTestId('qdi-range-preset-yesterday').props['aria-disabled']).toBe(true);
    expect(getByTestId('qdi-range-preset-manual-disabled').props['aria-disabled']).toBe(true);

    fireEvent.press(getByTestId('qdi-range-preset-yesterday'));
    fireEvent.press(getByTestId('qdi-range-preset-manual-disabled'));
    expect(onChange).not.toHaveBeenCalled();

    const allDisabled = renderWithTheme(
      <QuickDateInput
        testID="qdi-disabled"
        label="Fecha"
        referenceDate={REF_DATE}
        disabled
        onChange={onChange}
      />,
    );
    fireEvent.press(allDisabled.getByTestId('qdi-disabled-preset-today'));
    expect(onChange).not.toHaveBeenCalled();
  });
});
