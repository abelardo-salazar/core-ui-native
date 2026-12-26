import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { BottomTabBar } from '../components/BottomTabBar';
import { FAB } from '../components/FAB';
import { TabPanel, Tabs } from '../components/Tabs';
import { TopAppBar } from '../components/TopAppBar';
import { Typography } from '../components/Typography';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

describe('Capa 3: Navigation & Floating Actions', () => {
  describe('Tabs & TabPanel', () => {
    it('switches tabs in uncontrolled mode and respects disabled tabs', () => {
      const onValueChange = jest.fn();
      const { getByTestId, getByText } = renderWithTheme(
        <>
          <Tabs
            testID="tabs"
            defaultValue="a"
            onValueChange={onValueChange}
            items={[
              { value: 'a', label: 'Resumen', testID: 'tab-a' },
              { value: 'b', label: 'Actividad', badge: 3, testID: 'tab-b' },
              { value: 'c', label: 'Bloqueado', disabled: true, testID: 'tab-c' },
            ]}
          />
          <TabPanel value="a" activeValue="a">
            <Typography>Panel A</Typography>
          </TabPanel>
          <TabPanel value="b" activeValue="a">
            <Typography>Panel B</Typography>
          </TabPanel>
        </>,
      );

      expect(getByText('Panel A')).toBeTruthy();
      expect(getByTestId('tab-a').props.accessibilityState).toEqual({
        selected: true,
        disabled: false,
      });

      fireEvent.press(getByTestId('tab-c'));
      expect(onValueChange).not.toHaveBeenCalled();

      fireEvent.press(getByTestId('tab-b'));
      expect(onValueChange).toHaveBeenCalledWith('b');
    });
  });

  describe('TopAppBar', () => {
    it('renders title with header role and optional subtitle', () => {
      const { getByText } = renderWithTheme(
        <TopAppBar title="Inicio" subtitle="Resumen diario" elevated />,
      );

      expect(getByText('Inicio').props.accessibilityRole).toBe('header');
      expect(getByText('Resumen diario')).toBeTruthy();
    });
  });

  describe('BottomTabBar', () => {
    it('highlights active item and invokes onSelect', () => {
      const onSelect = jest.fn();
      const { getByTestId } = renderWithTheme(
        <BottomTabBar
          testID="bottom-nav"
          activeKey="home"
          onSelect={onSelect}
          items={[
            { key: 'home', label: 'Inicio', testID: 'nav-home' },
            { key: 'alerts', label: 'Alertas', badge: 5, testID: 'nav-alerts' },
          ]}
        />,
      );

      expect(getByTestId('nav-home').props.accessibilityState).toEqual({
        selected: true,
        disabled: false,
      });

      fireEvent.press(getByTestId('nav-alerts'));
      expect(onSelect).toHaveBeenCalledWith('alerts');
    });

    it('supports badgeCount, badgeTone and badgeSrLabel in accessibilityLabel', () => {
      const { getByTestId, queryByTestId, getByText } = renderWithTheme(
        <BottomTabBar
          testID="bottom-nav"
          activeKey="home"
          onSelect={jest.fn()}
          items={[
            { key: 'home', label: 'Inicio', badgeCount: 0, testID: 'nav-home' },
            {
              key: 'alerts',
              label: 'Alertas',
              badgeCount: 120,
              badgeTone: 'warning',
              badgeSrLabel: '120 alertas sin leer',
              testID: 'nav-alerts',
            },
            {
              key: 'inbox',
              label: 'Bandeja',
              badgeCount: 3,
              badgeSrLabel: '3 mensajes nuevos',
              accessibilityLabel: 'Bandeja personalizada',
              testID: 'nav-inbox',
            },
          ]}
        />,
      );

      expect(queryByTestId('nav-home-badge')).toBeNull();
      expect(getByTestId('nav-home').props.accessibilityLabel).toBe('Inicio');

      expect(getByText('99+', { includeHiddenElements: true })).toBeTruthy();
      expect(getByTestId('nav-alerts').props.accessibilityLabel).toBe(
        'Alertas, 120 alertas sin leer',
      );
      expect(
        getByTestId('nav-alerts-badge', { includeHiddenElements: true }).props
          .accessibilityElementsHidden,
      ).toBe(true);
      expect(
        getByTestId('nav-alerts-badge', { includeHiddenElements: true }).props
          .importantForAccessibility,
      ).toBe('no-hide-descendants');

      expect(getByTestId('nav-inbox').props.accessibilityLabel).toBe('Bandeja personalizada');
    });
  });

  describe('FAB', () => {
    it('renders extended label and ignores press when disabled or loading', () => {
      const onPress = jest.fn();
      const { getByTestId, getByText, rerender } = renderWithTheme(
        <FAB testID="fab" icon={<Typography>+</Typography>} label="Crear" onPress={onPress} />,
      );

      expect(getByText('Crear')).toBeTruthy();
      fireEvent.press(getByTestId('fab'));
      expect(onPress).toHaveBeenCalledTimes(1);

      rerender(
        <CoreUIProvider initialMode="light">
          <FAB testID="fab" icon={<Typography>+</Typography>} loading onPress={onPress} />
        </CoreUIProvider>,
      );

      expect(getByTestId('fab').props.accessibilityState).toEqual({ disabled: true, busy: true });
      expect(getByTestId('fab').props.onPress).toBeUndefined();
    });
  });
});
