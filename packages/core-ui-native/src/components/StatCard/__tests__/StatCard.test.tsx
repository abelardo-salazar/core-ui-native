import React from 'react';
import { render } from '@testing-library/react-native';

import { CoreUIProvider } from '../../../theme/CoreUIProvider';
import { StatCard } from '../StatCard';

describe('StatCard', () => {
  it('renders hint and enables tabularNums by default', () => {
    const { getByText } = render(
      <CoreUIProvider>
        <StatCard label="Ingresos" value="$12,450" hint="Actualizado hoy" />
      </CoreUIProvider>,
    );

    expect(getByText('Actualizado hoy')).toBeTruthy();
    const valueEl = getByText('$12,450');
    expect(valueEl.props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ fontVariant: ['tabular-nums'] })]),
    );
  });

  it('disables tabularNums when tabular is false', () => {
    const { getByText } = render(
      <CoreUIProvider>
        <StatCard label="Estado" value="Óptimo" tabular={false} />
      </CoreUIProvider>,
    );

    const valueEl = getByText('Óptimo');
    expect(JSON.stringify(valueEl.props.style)).not.toContain('tabular-nums');
  });
});
