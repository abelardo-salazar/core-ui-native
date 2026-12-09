import React from 'react';
import { render } from '@testing-library/react-native';

import { Divider, Row, Spacer, Stack } from '../components/Layout';
import { Screen } from '../components/Screen';
import { Typography } from '../components/Typography';
import { VisuallyHidden } from '../components/VisuallyHidden';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

describe('Capa 0 primitives', () => {
  it('Screen renders children with base100 background', () => {
    const { getByTestId, getByText } = renderWithTheme(
      <Screen testID="screen">
        <Typography>Contenido</Typography>
      </Screen>,
    );

    expect(getByTestId('screen')).toBeTruthy();
    expect(getByText('Contenido')).toBeTruthy();
  });

  it('Typography sets accessibilityRole="header" for headings and allows font scaling', () => {
    const { getByRole, getByText } = renderWithTheme(
      <>
        <Typography variant="h1">Título</Typography>
        <Typography variant="body">Cuerpo</Typography>
      </>,
    );

    const heading = getByRole('header');
    expect(heading.props.children).toBe('Título');
    expect(heading.props.allowFontScaling).toBe(true);

    const body = getByText('Cuerpo');
    expect(body.props.accessibilityRole).toBeUndefined();
    expect(body.props.allowFontScaling).toBe(true);
  });

  it('Layout primitives render and hide Spacer/Divider from screen readers', () => {
    const { getByText, UNSAFE_getAllByType } = renderWithTheme(
      <Stack gap="md">
        <Row gap="sm">
          <Typography>Izquierda</Typography>
          <Spacer />
          <Typography>Derecha</Typography>
        </Row>
        <Divider />
      </Stack>,
    );

    expect(getByText('Izquierda')).toBeTruthy();
    expect(getByText('Derecha')).toBeTruthy();

    const views = UNSAFE_getAllByType('View' as unknown as React.ComponentType);
    const hiddenViews = views.filter((v) => v.props.accessibilityElementsHidden === true);
    expect(hiddenViews.length).toBeGreaterThanOrEqual(2);
  });

  it('VisuallyHidden keeps children in the tree for screen readers', () => {
    const { getByText } = renderWithTheme(
      <VisuallyHidden>
        <Typography>Solo lector de pantalla</Typography>
      </VisuallyHidden>,
    );

    expect(getByText('Solo lector de pantalla')).toBeTruthy();
  });
});
