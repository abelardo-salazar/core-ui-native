import React from 'react';
import { render } from '@testing-library/react-native';

import { CoreUIProvider } from '../../../theme/CoreUIProvider';
import { SegmentedBar, SegmentedProgressBar } from '../SegmentedBar';

describe('SegmentedBar', () => {
  it('renders proportional flex segments, formattedValue, and footnote', () => {
    const { getByTestId, getByText } = render(
      <CoreUIProvider>
        <SegmentedBar
          testID="bar"
          footnote="Montos en USD"
          segments={[
            { id: 'a', label: 'Fijos', value: 70, formattedValue: '$700' },
            { id: 'b', label: 'Variables', value: 30, color: '#f59e0b', formattedValue: '$300' },
          ]}
        />
      </CoreUIProvider>,
    );

    expect(getByTestId('bar-segment-a').props.style).toMatchObject({ flex: 70 });
    expect(getByTestId('bar-segment-b').props.style).toMatchObject({
      flex: 30,
      backgroundColor: '#f59e0b',
    });
    expect(getByText('$700')).toBeTruthy();
    expect(getByText('$300')).toBeTruthy();
    expect(getByText('Montos en USD')).toBeTruthy();
  });

  it('renders emptyMessage when there are no positive segments', () => {
    const { getByText, queryByTestId } = render(
      <CoreUIProvider>
        <SegmentedProgressBar
          testID="empty-bar"
          segments={[]}
          emptyMessage="Sin datos registrados"
          footnote="Agrega movimientos"
        />
      </CoreUIProvider>,
    );

    expect(getByText('Sin datos registrados')).toBeTruthy();
    expect(getByText('Agrega movimientos')).toBeTruthy();
    expect(queryByTestId('empty-bar-track')).toBeNull();
  });

  it('exports SegmentedProgressBar as an alias of SegmentedBar', () => {
    expect(SegmentedProgressBar).toBe(SegmentedBar);
  });
});
