import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { TagChip, TagFilterBar, TagSelector, type TagOption } from '../index';
import { CoreUIProvider } from '../theme/CoreUIProvider';

const renderWithTheme = (ui: React.ReactElement) => render(<CoreUIProvider>{ui}</CoreUIProvider>);

const SAMPLE_TAGS: TagOption[] = [
  { id: '1', label: 'Comida', color: '#f97316' },
  { id: '2', label: 'Transporte', color: '#3b82f6' },
  { id: '3', label: 'Salud', color: '#10b981' },
  { id: '4', label: 'Educación', color: '#6366f1' },
  { id: '5', label: 'Hogar', color: '#8b5cf6' },
  { id: '6', label: 'Ocio', color: '#ec4899' },
  { id: '7', label: 'Viajes', color: '#14b8a6' },
  { id: '8', label: 'Tecnología', color: '#0ea5e9' },
  { id: '9', label: 'Ropa', color: '#f43f5e' },
  { id: '10', label: 'Mascotas', color: '#eab308' },
];

describe('TagChip', () => {
  it('renders label, supports active/selected state, onPress and onRemove', () => {
    const onPress = jest.fn();
    const onRemove = jest.fn();

    const { getByText, getByLabelText } = renderWithTheme(
      <TagChip label="Urgente" color="#ef4444" active onPress={onPress} onRemove={onRemove} />,
    );

    fireEvent.press(getByText('Urgente'));
    expect(onPress).toHaveBeenCalledTimes(1);

    fireEvent.press(getByLabelText('Eliminar Urgente'));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});

describe('TagFilterBar', () => {
  it('supports single select filtering and resetting with Todas', () => {
    const onChange = jest.fn();

    const { getByTestId, rerender } = renderWithTheme(
      <TagFilterBar
        testID="filter"
        tags={SAMPLE_TAGS.slice(0, 3)}
        mode="single"
        value={null}
        onChange={onChange}
      />,
    );

    fireEvent.press(getByTestId('filter-tag-1'));
    expect(onChange).toHaveBeenLastCalledWith('1');

    rerender(
      <CoreUIProvider>
        <TagFilterBar
          testID="filter"
          tags={SAMPLE_TAGS.slice(0, 3)}
          mode="single"
          value="1"
          onChange={onChange}
        />
      </CoreUIProvider>,
    );

    fireEvent.press(getByTestId('filter-all'));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it('supports multiple select toggling', () => {
    const onChange = jest.fn();

    const { getByTestId } = renderWithTheme(
      <TagFilterBar
        testID="filter"
        tags={SAMPLE_TAGS.slice(0, 3)}
        mode="multiple"
        value={['1']}
        onChange={onChange}
      />,
    );

    fireEvent.press(getByTestId('filter-tag-3'));
    expect(onChange).toHaveBeenLastCalledWith(['1', '3']);

    fireEvent.press(getByTestId('filter-all'));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });
});

describe('TagSelector', () => {
  it('hides SearchBar when tags length <= searchThreshold and shows it when above', () => {
    const { queryByTestId, rerender } = renderWithTheme(
      <TagSelector
        testID="selector"
        tags={SAMPLE_TAGS.slice(0, 4)}
        selectedIds={[]}
        onChange={jest.fn()}
        searchThreshold={8}
      />,
    );

    expect(queryByTestId('selector-search')).toBeNull();

    rerender(
      <CoreUIProvider>
        <TagSelector
          testID="selector"
          tags={SAMPLE_TAGS}
          selectedIds={[]}
          onChange={jest.fn()}
          searchThreshold={8}
        />
      </CoreUIProvider>,
    );

    expect(queryByTestId('selector-search')).not.toBeNull();
  });

  it('keeps selected tags visible when collapsed and toggles expand/collapse', () => {
    const { getByTestId, queryByTestId } = renderWithTheme(
      <TagSelector
        testID="selector"
        tags={SAMPLE_TAGS}
        selectedIds={['8']}
        onChange={jest.fn()}
        maxVisible={4}
      />,
    );

    // Selected tag id=8 must stay visible while collapsed.
    expect(queryByTestId('selector-tag-8')).not.toBeNull();
    // Unselected tag id=10 should be hidden while collapsed.
    expect(queryByTestId('selector-tag-10')).toBeNull();

    fireEvent.press(getByTestId('selector-toggle'));
    expect(queryByTestId('selector-tag-10')).not.toBeNull();
  });

  it('filters by search and shows inline create button only when no exact match exists', () => {
    const onCreateTag = jest.fn();

    const { getByTestId, queryByTestId } = renderWithTheme(
      <TagSelector
        testID="selector"
        tags={SAMPLE_TAGS}
        selectedIds={[]}
        onChange={jest.fn()}
        searchThreshold={5}
        onCreateTag={onCreateTag}
      />,
    );

    const searchInput = getByTestId('selector-search');

    // Exact match: should not show create button.
    fireEvent.changeText(searchInput, 'comida');
    expect(queryByTestId('selector-tag-1')).not.toBeNull();
    expect(queryByTestId('selector-create')).toBeNull();

    // Non-matching query: shows inline create button.
    fireEvent.changeText(searchInput, '  Inversiones  ');
    const createBtn = getByTestId('selector-create');
    fireEvent.press(createBtn);
    expect(onCreateTag).toHaveBeenCalledWith('Inversiones');
  });
});
