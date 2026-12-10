import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AspectRatio } from '../components/AspectRatio';
import { Card } from '../components/Card';
import { Image } from '../components/Image';
import { ListItem } from '../components/ListItem';
import { ScrollRow } from '../components/ScrollRow';
import { SectionHeader } from '../components/SectionHeader';
import { Typography } from '../components/Typography';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

describe('Capa 2: Surfaces & Lists', () => {
  describe('Card', () => {
    it('renders static content and handles pressable state when onPress is provided', () => {
      const onPress = jest.fn();
      const { getByTestId, getByText } = renderWithTheme(
        <>
          <Card testID="static-card">
            <Typography>Contenido estático</Typography>
          </Card>
          <Card testID="pressable-card" onPress={onPress}>
            <Typography>Tarjeta interactiva</Typography>
          </Card>
          <Card testID="disabled-card" onPress={onPress} disabled>
            <Typography>Tarjeta deshabilitada</Typography>
          </Card>
        </>,
      );

      expect(getByText('Contenido estático')).toBeTruthy();

      fireEvent.press(getByTestId('pressable-card'));
      expect(onPress).toHaveBeenCalledTimes(1);

      expect(getByTestId('disabled-card').props.accessibilityState).toEqual({ disabled: true });
    });
  });

  describe('ListItem', () => {
    it('renders title, subtitle, selected state and handles press', () => {
      const onPress = jest.fn();
      const { getByTestId, getByText } = renderWithTheme(
        <ListItem
          testID="profile-item"
          title="Perfil"
          subtitle="Configura tu cuenta"
          selected
          showChevron
          divider
          onPress={onPress}
        />,
      );

      expect(getByText('Perfil')).toBeTruthy();
      expect(getByText('Configura tu cuenta')).toBeTruthy();
      expect(getByTestId('profile-item').props.accessibilityState).toEqual({
        disabled: false,
        selected: true,
      });

      fireEvent.press(getByTestId('profile-item'));
      expect(onPress).toHaveBeenCalledTimes(1);
    });
  });

  describe('SectionHeader', () => {
    it('renders heading role and invokes action callback', () => {
      const onActionPress = jest.fn();
      const { getByRole, getByLabelText } = renderWithTheme(
        <SectionHeader
          title="Recientes"
          subtitle="Últimos elementos"
          actionLabel="Ver todo"
          onActionPress={onActionPress}
        />,
      );

      expect(getByRole('header')).toBeTruthy();
      fireEvent.press(getByLabelText('Ver todo'));
      expect(onActionPress).toHaveBeenCalledTimes(1);
    });
  });

  describe('ScrollRow & AspectRatio', () => {
    it('renders horizontal ScrollRow and guards invalid AspectRatio', () => {
      const { getByTestId, getByText } = renderWithTheme(
        <ScrollRow testID="scroll-row">
          <AspectRatio testID="valid-ratio" ratio={16 / 9}>
            <Typography>16:9</Typography>
          </AspectRatio>
          <AspectRatio testID="invalid-ratio" ratio={0}>
            <Typography>Fallback</Typography>
          </AspectRatio>
        </ScrollRow>,
      );

      expect(getByTestId('scroll-row').props.horizontal).toBe(true);
      expect(getByText('16:9')).toBeTruthy();
      expect(getByTestId('invalid-ratio').props.style).toEqual(
        expect.arrayContaining([expect.objectContaining({ aspectRatio: 1 })]),
      );
    });
  });

  describe('Image', () => {
    it('switches to fallback when image fails to load', () => {
      const { getByTestId, getByText } = renderWithTheme(
        <Image
          testID="hero-image"
          source={{ uri: 'https://example.com/broken.png' }}
          alt="Portada"
          fallback={<Typography>Error de carga</Typography>}
        />,
      );

      fireEvent(getByTestId('hero-image'), 'error', { nativeEvent: {} });
      expect(getByText('Error de carga')).toBeTruthy();
    });
  });
});
