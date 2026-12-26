import React from 'react';
import { Text } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import {
  EntityPicker,
  VisualMultiSelectGroup,
  VisualRadioGroup,
  type VisualRadioOption,
} from '../components/VisualRadioGroup';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

const BASE_OPTIONS: VisualRadioOption[] = [
  { value: 'food', label: 'Comida', icon: <Text>🍔</Text>, color: '#ef4444' },
  { value: 'home', label: 'Hogar', icon: <Text>🏠</Text>, color: '#3b82f6' },
  { value: 'work', label: 'Trabajo', icon: <Text>💼</Text>, disabled: true },
  { value: 'health', label: 'Salud', icon: <Text>💊</Text>, color: 'success' },
  { value: 'travel', label: 'Viajes', icon: <Text>✈️</Text>, color: '#8b5cf6' },
  { value: 'fun', label: 'Ocio', icon: <Text>🎮</Text>, color: '#f59e0b' },
];

describe('VisualRadioGroup / EntityPicker', () => {
  it('supports uncontrolled and controlled selection in grid and pills variants', () => {
    const onChange = jest.fn();
    const { getByTestId } = renderWithTheme(
      <VisualRadioGroup
        testID="vrg-grid"
        label="Categoría"
        options={BASE_OPTIONS}
        defaultValue="food"
        onChange={onChange}
      />,
    );

    expect(getByTestId('vrg-grid-option-food').props['aria-checked']).toBe(true);
    expect(getByTestId('vrg-grid-option-home').props['aria-checked']).toBe(false);

    fireEvent.press(getByTestId('vrg-grid-option-home'));
    expect(onChange).toHaveBeenCalledWith('home');
    expect(getByTestId('vrg-grid-option-home').props['aria-checked']).toBe(true);
    expect(getByTestId('vrg-grid-option-food').props['aria-checked']).toBe(false);

    const onPillChange = jest.fn();
    const pills = renderWithTheme(
      <EntityPicker
        testID="vrg-pills"
        label="Prioridad"
        variant="pills"
        options={BASE_OPTIONS.slice(0, 3)}
        value="food"
        onChange={onPillChange}
      />,
    );

    fireEvent.press(pills.getByTestId('vrg-pills-option-home'));
    expect(onPillChange).toHaveBeenCalledWith('home');
    // Controlled value remains 'food' until parent updates it
    expect(pills.getByTestId('vrg-pills-option-food').props['aria-checked']).toBe(true);
  });

  it('exposes radiogroup, radio, aria-labelledby, and roving tabIndex accessibility props', () => {
    const { getByTestId, getByText } = renderWithTheme(
      <VisualRadioGroup
        testID="vrg-a11y"
        label="Categoría"
        options={BASE_OPTIONS.slice(0, 4)}
        defaultValue="home"
      />,
    );

    const group = getByTestId('vrg-a11y');
    const label = getByText('Categoría');

    expect(group.props.role).toBe('radiogroup');
    expect(group.props.accessibilityRole).toBe('radiogroup');
    expect(group.props['aria-labelledby']).toBe(label.props.nativeID);

    const food = getByTestId('vrg-a11y-option-food');
    const home = getByTestId('vrg-a11y-option-home');
    const work = getByTestId('vrg-a11y-option-work');

    expect(food.props.role).toBe('radio');
    expect(food.props['aria-checked']).toBe(false);
    expect(food.props.tabIndex).toBe(-1);

    expect(home.props.role).toBe('radio');
    expect(home.props['aria-checked']).toBe(true);
    expect(home.props.tabIndex).toBe(0);

    expect(work.props['aria-disabled']).toBe(true);
    expect(work.props.tabIndex).toBe(-1);
  });

  it('navigates with arrow, Home, and End keys while skipping disabled options', () => {
    const onChange = jest.fn();
    const { getByTestId } = renderWithTheme(
      <VisualRadioGroup
        testID="vrg-kbd"
        label="Categoría"
        options={BASE_OPTIONS.slice(0, 4)}
        defaultValue="home"
        onChange={onChange}
      />,
    );

    const home = getByTestId('vrg-kbd-option-home');
    // ArrowRight from 'home' should skip disabled 'work' and select 'health'
    fireEvent(home, 'keyDown', { key: 'ArrowRight', preventDefault: jest.fn() });
    expect(onChange).toHaveBeenLastCalledWith('health');

    const health = getByTestId('vrg-kbd-option-health');
    // ArrowDown from last enabled 'health' wraps to 'food'
    fireEvent(health, 'keyDown', { key: 'ArrowDown', preventDefault: jest.fn() });
    expect(onChange).toHaveBeenLastCalledWith('food');

    const food = getByTestId('vrg-kbd-option-food');
    // ArrowLeft from 'food' wraps to last enabled 'health'
    fireEvent(food, 'keyDown', { key: 'ArrowLeft', preventDefault: jest.fn() });
    expect(onChange).toHaveBeenLastCalledWith('health');

    // Home selects first enabled ('food'), End selects last enabled ('health')
    fireEvent(health, 'keyDown', { key: 'Home', preventDefault: jest.fn() });
    expect(onChange).toHaveBeenLastCalledWith('food');

    fireEvent(food, 'keyDown', { key: 'End', preventDefault: jest.fn() });
    expect(onChange).toHaveBeenLastCalledWith('health');
  });

  it('prevents selecting disabled options individually or when the group is disabled', () => {
    const onChange = jest.fn();
    const { getByTestId } = renderWithTheme(
      <VisualRadioGroup
        testID="vrg-dis"
        label="Categoría"
        options={BASE_OPTIONS.slice(0, 4)}
        defaultValue="food"
        onChange={onChange}
      />,
    );

    fireEvent.press(getByTestId('vrg-dis-option-work'));
    fireEvent(getByTestId('vrg-dis-option-work'), 'keyDown', {
      key: 'Enter',
      preventDefault: jest.fn(),
    });
    expect(onChange).not.toHaveBeenCalled();

    const groupDisabled = renderWithTheme(
      <VisualRadioGroup
        testID="vrg-all-dis"
        label="Categoría"
        options={BASE_OPTIONS.slice(0, 2)}
        disabled
        onChange={onChange}
      />,
    );
    fireEvent.press(groupDisabled.getByTestId('vrg-all-dis-option-home'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('collapses overflow behind Ver más (+N) / Ver menos and keeps selected option visible', () => {
    const { getByTestId, queryByTestId, getByText } = renderWithTheme(
      <VisualRadioGroup
        testID="vrg-max"
        label="Categoría"
        options={BASE_OPTIONS}
        maxVisible={3}
        defaultValue="fun"
      />,
    );

    // Selected option ('fun', index 5) must remain visible even when collapsed
    expect(getByTestId('vrg-max-option-fun')).toBeTruthy();
    expect(getByTestId('vrg-max-option-food')).toBeTruthy();
    expect(queryByTestId('vrg-max-option-travel')).toBeNull();
    expect(getByText('Ver más (+3)')).toBeTruthy();

    fireEvent.press(getByTestId('vrg-max-toggle'));
    expect(getByTestId('vrg-max-option-travel')).toBeTruthy();
    expect(getByTestId('vrg-max-option-health')).toBeTruthy();
    expect(getByText('Ver menos')).toBeTruthy();

    fireEvent.press(getByTestId('vrg-max-toggle'));
    expect(queryByTestId('vrg-max-option-travel')).toBeNull();
    expect(getByTestId('vrg-max-option-fun')).toBeTruthy();
    expect(getByText('Ver más (+3)')).toBeTruthy();
  });

  it('supports allowDeselect in single mode', () => {
    const onChange = jest.fn();
    const { getByTestId } = renderWithTheme(
      <VisualRadioGroup
        testID="vrg-deselect"
        label="Filtro"
        options={BASE_OPTIONS.slice(0, 3)}
        defaultValue="food"
        allowDeselect
        onChange={onChange}
      />,
    );

    expect(getByTestId('vrg-deselect-option-food').props['aria-checked']).toBe(true);
    fireEvent.press(getByTestId('vrg-deselect-option-food'));
    expect(onChange).toHaveBeenCalledWith(undefined);
    expect(getByTestId('vrg-deselect-option-food').props['aria-checked']).toBe(false);
  });

  it('supports multiple mode and VisualMultiSelectGroup with group/checkbox roles and collapsible overflow', () => {
    const onChange = jest.fn();
    const { getByTestId, queryByTestId } = renderWithTheme(
      <VisualMultiSelectGroup
        testID="vrg-multi"
        label="Intereses"
        options={BASE_OPTIONS}
        maxVisible={3}
        defaultValue={['travel', 'fun']}
        onChange={onChange}
      />,
    );

    const group = getByTestId('vrg-multi');
    expect(group.props.role).toBe('group');

    const travel = getByTestId('vrg-multi-option-travel');
    const fun = getByTestId('vrg-multi-option-fun');
    const food = getByTestId('vrg-multi-option-food');

    expect(travel.props.role).toBe('checkbox');
    expect(travel.props.accessibilityRole).toBe('checkbox');
    expect(travel.props['aria-checked']).toBe(true);
    expect(fun.props['aria-checked']).toBe(true);
    expect(food.props['aria-checked']).toBe(false);
    expect(queryByTestId('vrg-multi-option-health')).toBeNull();

    fireEvent.press(food);
    expect(onChange).toHaveBeenLastCalledWith(['travel', 'fun', 'food']);

    fireEvent.press(travel);
    expect(onChange).toHaveBeenLastCalledWith(['fun', 'food']);
  });
});
