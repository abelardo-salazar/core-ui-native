import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import { useCollapsibleSelection } from '../hooks/useCollapsibleSelection';

interface DemoItem {
  id: string;
  label: string;
}

const ITEMS: DemoItem[] = [
  { id: 'a', label: 'A' },
  { id: 'b', label: 'B' },
  { id: 'c', label: 'C' },
  { id: 'd', label: 'D' },
  { id: 'e', label: 'E' },
  { id: 'f', label: 'F' },
];

const getKey = (item: DemoItem) => item.id;

function Harness({
  items = ITEMS,
  selectedKeys,
  maxVisible,
  defaultExpanded,
}: {
  items?: readonly DemoItem[];
  selectedKeys: readonly string[] | ReadonlySet<string>;
  maxVisible?: number;
  defaultExpanded?: boolean;
}) {
  const { visibleItems, hiddenCount, isCollapsible, expanded, toggleExpanded, setExpanded } =
    useCollapsibleSelection({ items, selectedKeys, getKey, maxVisible, defaultExpanded });

  return (
    <View>
      <Text testID="visible">{visibleItems.map((i) => i.id).join(',')}</Text>
      <Text testID="hidden">{String(hiddenCount)}</Text>
      <Text testID="collapsible">{String(isCollapsible)}</Text>
      <Text testID="expanded">{String(expanded)}</Text>
      <Pressable testID="toggle" onPress={toggleExpanded}>
        <Text>Toggle</Text>
      </Pressable>
      <Pressable testID="expand" onPress={() => setExpanded(true)}>
        <Text>Expand</Text>
      </Pressable>
      <Pressable testID="collapse" onPress={() => setExpanded(false)}>
        <Text>Collapse</Text>
      </Pressable>
    </View>
  );
}

describe('useCollapsibleSelection', () => {
  it('keeps selected keys outside maxVisible visible without duplicates and in original order', () => {
    const { getByTestId } = render(<Harness selectedKeys={['f', 'e', 'f']} maxVisible={3} />);

    expect(getByTestId('visible').props.children).toBe('a,e,f');
    expect(getByTestId('hidden').props.children).toBe('3');
    expect(getByTestId('collapsible').props.children).toBe('true');
    expect(getByTestId('expanded').props.children).toBe('false');

    fireEvent.press(getByTestId('toggle'));
    expect(getByTestId('visible').props.children).toBe('a,b,c,d,e,f');
    expect(getByTestId('hidden').props.children).toBe('0');
    expect(getByTestId('expanded').props.children).toBe('true');

    fireEvent.press(getByTestId('collapse'));
    expect(getByTestId('visible').props.children).toBe('a,e,f');
    expect(getByTestId('hidden').props.children).toBe('3');
  });

  it('keeps all selected items visible even when selected count exceeds maxVisible', () => {
    const { getByTestId } = render(
      <Harness selectedKeys={new Set(['b', 'd', 'e', 'f'])} maxVisible={2} />,
    );

    expect(getByTestId('visible').props.children).toBe('b,d,e,f');
    expect(getByTestId('hidden').props.children).toBe('2');
    expect(getByTestId('collapsible').props.children).toBe('true');
  });

  it('respects defaultExpanded', () => {
    const { getByTestId } = render(<Harness selectedKeys={[]} maxVisible={3} defaultExpanded />);

    expect(getByTestId('visible').props.children).toBe('a,b,c,d,e,f');
    expect(getByTestId('expanded').props.children).toBe('true');
    expect(getByTestId('hidden').props.children).toBe('0');

    fireEvent.press(getByTestId('collapse'));
    expect(getByTestId('visible').props.children).toBe('a,b,c');
  });

  it('handles edge cases (empty items, maxVisible <= 0, maxVisible >= items.length)', () => {
    const empty = render(<Harness items={[]} selectedKeys={['a']} maxVisible={3} />);
    expect(empty.getByTestId('visible').props.children).toBe('');
    expect(empty.getByTestId('collapsible').props.children).toBe('false');
    expect(empty.getByTestId('hidden').props.children).toBe('0');

    const zero = render(<Harness selectedKeys={['a']} maxVisible={0} />);
    expect(zero.getByTestId('visible').props.children).toBe('a,b,c,d,e,f');
    expect(zero.getByTestId('collapsible').props.children).toBe('false');

    const large = render(<Harness selectedKeys={['a']} maxVisible={20} />);
    expect(large.getByTestId('visible').props.children).toBe('a,b,c,d,e,f');
    expect(large.getByTestId('collapsible').props.children).toBe('false');
  });
});
