import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';

import { CoreUIProvider } from '../../../theme/CoreUIProvider';
import { SectionCardHeader } from '../SectionCardHeader';

describe('SectionCardHeader', () => {
  it('renders title, description, and actions in responsive layout by default', () => {
    const { getByText, getByTestId } = render(
      <CoreUIProvider>
        <SectionCardHeader
          testID="header"
          title="Resumen mensual"
          description="Balance del periodo actual"
          actions={<Text>Editar</Text>}
        />
      </CoreUIProvider>,
    );

    expect(getByText('Resumen mensual')).toBeTruthy();
    expect(getByText('Balance del periodo actual')).toBeTruthy();
    expect(getByText('Editar')).toBeTruthy();
    expect(getByTestId('header').props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ flexDirection: 'column' })]),
    );
  });

  it('uses row direction when actionsLayout is inline', () => {
    const { getByTestId } = render(
      <CoreUIProvider>
        <SectionCardHeader
          testID="header-inline"
          title="Movimientos"
          actionsLayout="inline"
          actions={<Text>Ver todo</Text>}
        />
      </CoreUIProvider>,
    );

    expect(getByTestId('header-inline').props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ flexDirection: 'row' })]),
    );
  });
});
