import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { Alert } from '../components/Alert';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';
import { OfflineBanner } from '../components/OfflineBanner';
import { Timeline } from '../components/Timeline';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

describe('Capa 2: Identity & Status', () => {
  describe('Avatar', () => {
    it('renders initials from name and exposes image accessibility role', () => {
      const { getByTestId, getByText } = renderWithTheme(
        <Avatar testID="user-avatar" name="Abelardo Salazar" status="online" />,
      );

      expect(getByText('AS')).toBeTruthy();
      expect(getByTestId('user-avatar').props.accessibilityRole).toBe('image');
      expect(getByTestId('user-avatar').props.accessibilityLabel).toBe('Abelardo Salazar');
    });
  });

  describe('Badge', () => {
    it('formats count with max cap and supports dot mode', () => {
      const { getByText, getByTestId } = renderWithTheme(
        <>
          <Badge label="Nuevo" />
          <Badge count={120} max={99} />
          <Badge dot testID="dot-badge" />
        </>,
      );

      expect(getByText('Nuevo')).toBeTruthy();
      expect(getByText('99+')).toBeTruthy();
      expect(getByTestId('dot-badge')).toBeTruthy();
    });
  });

  describe('Alert', () => {
    it('sets live region and triggers action and dismiss callbacks', () => {
      const onActionPress = jest.fn();
      const onDismiss = jest.fn();
      const { getByTestId, getByLabelText } = renderWithTheme(
        <Alert
          testID="error-alert"
          tone="error"
          title="Error de sincronización"
          description="No se pudo guardar el cambio."
          actionLabel="Reintentar"
          onActionPress={onActionPress}
          onDismiss={onDismiss}
        />,
      );

      expect(getByTestId('error-alert').props.accessibilityRole).toBe('alert');
      expect(getByTestId('error-alert').props.accessibilityLiveRegion).toBe('assertive');

      fireEvent.press(getByLabelText('Reintentar'));
      expect(onActionPress).toHaveBeenCalledTimes(1);

      fireEvent.press(getByLabelText('Cerrar alerta'));
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });
  });

  describe('EmptyState', () => {
    it('renders title, description and invokes primary/secondary actions', () => {
      const onPrimary = jest.fn();
      const onSecondary = jest.fn();
      const { getByText } = renderWithTheme(
        <EmptyState
          title="Sin resultados"
          description="Intenta con otra búsqueda."
          actionLabel="Limpiar filtros"
          onActionPress={onPrimary}
          secondaryActionLabel="Explorar"
          onSecondaryActionPress={onSecondary}
        />,
      );

      expect(getByText('Sin resultados')).toBeTruthy();
      fireEvent.press(getByText('Limpiar filtros'));
      fireEvent.press(getByText('Explorar'));
      expect(onPrimary).toHaveBeenCalledTimes(1);
      expect(onSecondary).toHaveBeenCalledTimes(1);
    });
  });

  describe('OfflineBanner', () => {
    it('hides when visible is false and triggers onRetry when visible', () => {
      const onRetry = jest.fn();
      const hidden = renderWithTheme(<OfflineBanner testID="offline" visible={false} />);
      expect(hidden.queryByTestId('offline')).toBeNull();

      const visible = renderWithTheme(<OfflineBanner testID="offline" visible onRetry={onRetry} />);
      expect(visible.getByTestId('offline').props.accessibilityRole).toBe('alert');
      fireEvent.press(visible.getByLabelText('Reintentar'));
      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });

  describe('Timeline', () => {
    it('renders ordered timeline items with timestamps', () => {
      const { getByText } = renderWithTheme(
        <Timeline
          items={[
            { id: '1', title: 'Pedido creado', timestamp: '10:00', status: 'completed' },
            { id: '2', title: 'En camino', timestamp: '10:30', status: 'current' },
          ]}
        />,
      );

      expect(getByText('Pedido creado')).toBeTruthy();
      expect(getByText('10:00')).toBeTruthy();
      expect(getByText('En camino')).toBeTruthy();
      expect(getByText('10:30')).toBeTruthy();
    });
  });
});
