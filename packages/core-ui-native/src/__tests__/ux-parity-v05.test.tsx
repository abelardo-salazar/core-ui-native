import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Text } from 'react-native';

import {
  BottomSheet,
  ColorIconPicker,
  ColorPicker,
  CoreUIProvider,
  DatePicker,
  DateRangePicker,
  Dialog,
  IconPicker,
  QuickDateInput,
  SectionHeader,
  SegmentedControl,
  SegmentedTabs,
  SummaryStatCard,
  darkTheme,
  lightTheme,
} from '../index';

function renderWithTheme(ui: React.ReactElement, colorScheme: 'light' | 'dark' = 'light') {
  return render(<CoreUIProvider mode={colorScheme}>{ui}</CoreUIProvider>);
}

function resolveStyle(styleProp: unknown): Record<string, unknown> {
  const raw = typeof styleProp === 'function' ? styleProp({ pressed: false }) : styleProp;
  if (Array.isArray(raw)) {
    return Object.assign({}, ...raw.filter(Boolean).map(resolveStyle));
  }
  if (raw && typeof raw === 'object') {
    return raw as Record<string, unknown>;
  }
  return {};
}

describe('UX/UI parity v0.5.0', () => {
  it('renders Dialog as an adaptive bottom-sheet with rounded top corners and sticky footer', () => {
    const onPrimary = jest.fn();
    const onSecondary = jest.fn();
    const { getByTestId, getByText } = renderWithTheme(
      <Dialog
        visible
        presentation="bottom-sheet"
        onClose={jest.fn()}
        title="Nuevo movimiento"
        description="Completa los detalles del registro."
        primaryAction={{ label: 'Guardar', onPress: onPrimary, testID: 'dlg-save' }}
        secondaryAction={{ label: 'Cancelar', onPress: onSecondary, testID: 'dlg-cancel' }}
        testID="dlg"
      >
        <Text>Formulario</Text>
      </Dialog>,
    );

    const sheet = getByTestId('dlg');
    const sheetStyle = resolveStyle(sheet.props.style);
    expect(sheetStyle.borderTopLeftRadius).toBe(lightTheme.radii.box);
    expect(sheetStyle.borderTopRightRadius).toBe(lightTheme.radii.box);
    expect(getByTestId('dlg-footer')).toBeTruthy();
    expect(getByText('Completa los detalles del registro.')).toBeTruthy();

    fireEvent.press(getByTestId('dlg-save'));
    expect(onPrimary).toHaveBeenCalledTimes(1);
    fireEvent.press(getByTestId('dlg-cancel'));
    expect(onSecondary).toHaveBeenCalledTimes(1);
  });

  it('renders DatePicker and QuickDateInput consistently in light and dark themes with >= 44pt targets', () => {
    const { getByTestId: getLight } = renderWithTheme(
      <QuickDateInput label="Fecha" referenceDate={new Date(2026, 11, 24)} testID="qdate-light" />,
      'light',
    );
    const lightPillStyle = resolveStyle(getLight('qdate-light-preset-today').props.style);
    expect(lightPillStyle.minHeight).toBeGreaterThanOrEqual(44);

    const { getByTestId: getDark } = renderWithTheme(
      <DatePicker label="Fecha de pago" placeholder="Elegir fecha" testID="dp-dark" />,
      'dark',
    );
    const triggerStyle = resolveStyle(getDark('dp-dark').props.style);
    expect(triggerStyle.backgroundColor).toBe(darkTheme.colors.base100);
    expect(triggerStyle.minHeight).toBeGreaterThanOrEqual(44);
  });

  it('supports semantic tones, icon renderers, and >= 44pt targets in SegmentedControl', () => {
    const onValueChange = jest.fn();
    const { getByTestId } = renderWithTheme(
      <SegmentedControl
        value="expense"
        onValueChange={onValueChange}
        accessibilityLabel="Tipo de movimiento"
        options={[
          {
            value: 'income',
            label: 'Ingreso',
            tone: 'success',
            icon: ({ color }) => (
              <Text testID="icon-income" style={{ color }}>
                +
              </Text>
            ),
          },
          {
            value: 'expense',
            label: 'Gasto',
            tone: 'error',
            icon: ({ color }) => (
              <Text testID="icon-expense" style={{ color }}>
                -
              </Text>
            ),
          },
        ]}
        testID="seg"
      />,
    );

    expect(getByTestId('seg').props.accessibilityRole).toBe('tablist');
    const expenseTab = getByTestId('seg-option-expense');
    const expenseStyle = resolveStyle(expenseTab.props.style);
    expect(expenseStyle.minHeight).toBeGreaterThanOrEqual(44);
    expect(expenseStyle.backgroundColor).toBe(lightTheme.colors.errorFocus);
    expect(expenseTab.props.accessibilityState).toEqual({ selected: true, disabled: false });

    const expenseIconStyle = resolveStyle(getByTestId('icon-expense').props.style);
    expect(expenseIconStyle.color).toBe(lightTheme.colors.errorFocusContent);

    fireEvent.press(getByTestId('seg-option-income'));
    expect(onValueChange).toHaveBeenCalledWith('income');
  });

  it('renders SegmentedTabs at 100% width with equal flex: 1 segments and >= 44pt targets', () => {
    const { getByTestId } = renderWithTheme(
      <SegmentedTabs
        testID="seg-tabs"
        defaultValue="a"
        items={[
          { value: 'a', label: 'Resumen', testID: 'tab-a' },
          { value: 'b', label: 'Detalle', testID: 'tab-b' },
        ]}
      />,
    );

    const listStyle = resolveStyle(getByTestId('seg-tabs').props.style);
    expect(listStyle.width).toBe('100%');

    for (const id of ['tab-a', 'tab-b']) {
      const tabStyle = resolveStyle(getByTestId(id).props.style);
      expect(tabStyle.flex).toBe(1);
      expect(tabStyle.minHeight).toBeGreaterThanOrEqual(44);
    }
  });

  it('renders ColorPicker and IconPicker in full-width uniform grids without nested ScrollView by default', () => {
    const { queryByTestId: queryColor } = renderWithTheme(
      <ColorPicker testID="cp" value="primary" />,
    );
    expect(queryColor('cp-cell-primary')).toBeTruthy();

    const { queryByTestId: queryIcon } = renderWithTheme(
      <IconPicker
        testID="ip"
        options={[
          { value: 'home', label: 'Inicio', icon: 'H' },
          { value: 'card', label: 'Tarjeta', icon: 'C' },
          { value: 'food', label: 'Comida', icon: 'F' },
        ]}
        value="home"
      />,
    );
    expect(queryIcon('ip-scroll')).toBeNull();
    expect(queryIcon('ip-icon-home')).toBeTruthy();
  });

  it('supports stacked full-width CTA and compact icon actions in SectionHeader', () => {
    const onAdd = jest.fn();
    const onEdit = jest.fn();
    const { getByTestId } = renderWithTheme(
      <SectionHeader
        testID="sh"
        title="Categorías"
        subtitle="Organiza tus movimientos"
        actionLabel="Nueva categoría"
        actionLayout="stacked"
        onActionPress={onAdd}
        actions={[
          {
            label: 'Editar',
            icon: <Text>E</Text>,
            onPress: onEdit,
            testID: 'sh-edit',
          },
        ]}
      />,
    );

    const editStyle = resolveStyle(getByTestId('sh-edit').props.style);
    expect(editStyle.minWidth).toBeGreaterThanOrEqual(44);
    expect(editStyle.minHeight).toBeGreaterThanOrEqual(44);

    fireEvent.press(getByTestId('sh-edit'));
    expect(onEdit).toHaveBeenCalledTimes(1);
    fireEvent.press(getByTestId('sh-action'));
    expect(onAdd).toHaveBeenCalledTimes(1);
  });

  it('renders SummaryStatCard with tabular numerals and accessible summary label', () => {
    const onPress = jest.fn();
    const { getByTestId, getByText } = renderWithTheme(
      <SummaryStatCard
        testID="ssc"
        label="Total del mes"
        value="$1,250.00"
        subtitle="12 movimientos"
        tone="primary"
        onPress={onPress}
      />,
    );

    const card = getByTestId('ssc');
    expect(card.props.accessibilityLabel).toBe('Total del mes: $1,250.00, 12 movimientos');

    const valueNode = getByText('$1,250.00');
    const valueStyle = resolveStyle(valueNode.props.style);
    expect(valueStyle.fontVariant).toContain('tabular-nums');

    fireEvent.press(card);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('prevents clipping in adaptive Dialog with ColorIconPicker and sticky footer', () => {
    const { getByTestId } = renderWithTheme(
      <Dialog
        visible
        presentation="bottom-sheet"
        onClose={jest.fn()}
        title="Nueva categoría"
        primaryAction={{ label: 'Guardar', onPress: jest.fn(), testID: 'dlg-cip-save' }}
        testID="dlg-cip"
      >
        <ColorIconPicker
          testID="cip"
          icons={[
            { value: 'a', label: 'A', icon: 'A' },
            { value: 'b', label: 'B', icon: 'B' },
            { value: 'c', label: 'C', icon: 'C' },
            { value: 'd', label: 'D', icon: 'D' },
          ]}
        />
      </Dialog>,
    );

    const scroll = getByTestId('dlg-cip-scroll');
    const scrollStyle = resolveStyle(scroll.props.style);
    const contentStyle = resolveStyle(scroll.props.contentContainerStyle);
    expect(scrollStyle.flexShrink).toBe(1);
    expect(contentStyle.paddingBottom).toBeGreaterThanOrEqual(lightTheme.spacing.xl);

    const footerStyle = resolveStyle(getByTestId('dlg-cip-footer').props.style);
    expect(footerStyle.backgroundColor).toBe(lightTheme.colors.base100);
    expect(footerStyle.paddingBottom).toBeGreaterThanOrEqual(lightTheme.spacing.lg);

    const iconStyle = resolveStyle(getByTestId('cip-icon-icon-a').props.style);
    expect(iconStyle.minHeight).toBeGreaterThanOrEqual(44);
  });

  it('gives BottomSheet scrollable body breathing room above sticky footer', () => {
    const { getByTestId } = renderWithTheme(
      <BottomSheet
        visible
        onClose={jest.fn()}
        title="Filtros"
        footer={<Text>Aplicar</Text>}
        testID="bs-sticky"
      >
        <Text>Contenido largo</Text>
      </BottomSheet>,
    );

    const scroll = getByTestId('bs-sticky-scroll');
    const scrollStyle = resolveStyle(scroll.props.style);
    const contentStyle = resolveStyle(scroll.props.contentContainerStyle);
    expect(scrollStyle.flexShrink).toBe(1);
    expect(contentStyle.paddingBottom).toBeGreaterThanOrEqual(lightTheme.spacing.xl);

    const footerStyle = resolveStyle(getByTestId('bs-sticky-footer').props.style);
    expect(footerStyle.backgroundColor).toBe(lightTheme.colors.base100);
    expect(footerStyle.paddingBottom).toBeGreaterThanOrEqual(lightTheme.spacing.lg);
  });

  it('renders right-aligned calendar icon with light/dark contrast in DatePicker and DateRangePicker', () => {
    const { getByTestId: getLight } = renderWithTheme(
      <>
        <DatePicker testID="dp-empty-light" label="Inicio" />
        <DatePicker testID="dp-filled-light" label="Fin" value={new Date(2026, 11, 24)} />
        <DateRangePicker testID="drp-light" label="Rango" />
      </>,
      'light',
    );

    expect(getLight('dp-empty-light-right-icon')).toBeTruthy();
    expect(getLight('dp-empty-light-calendar-icon', { includeHiddenElements: true })).toBeTruthy();
    expect(getLight('drp-light-right-icon')).toBeTruthy();
    expect(getLight('drp-light-calendar-icon', { includeHiddenElements: true })).toBeTruthy();

    const emptyTriggerStyle = resolveStyle(getLight('dp-empty-light').props.style);
    expect(emptyTriggerStyle.paddingHorizontal).toBe(lightTheme.spacing.md);

    const emptyPinColor = resolveStyle(
      getLight('dp-empty-light-calendar-icon', { includeHiddenElements: true }).props.children[0]
        .props.children[0].props.style,
    ).backgroundColor;
    expect(emptyPinColor).toBe(lightTheme.colors.baseContentMuted);

    const filledPinColor = resolveStyle(
      getLight('dp-filled-light-calendar-icon', { includeHiddenElements: true }).props.children[0]
        .props.children[0].props.style,
    ).backgroundColor;
    expect(filledPinColor).toBe(lightTheme.colors.baseContent);

    const { getByTestId: getDark } = renderWithTheme(
      <DatePicker testID="dp-filled-dark" label="Pago" value={new Date(2026, 11, 24)} />,
      'dark',
    );
    const darkPinColor = resolveStyle(
      getDark('dp-filled-dark-calendar-icon', { includeHiddenElements: true }).props.children[0]
        .props.children[0].props.style,
    ).backgroundColor;
    expect(darkPinColor).toBe(darkTheme.colors.baseContent);
  });
});
