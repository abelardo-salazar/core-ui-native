import React from 'react';
import { Text } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import {
  ColorIconPicker,
  ColorPicker,
  DataTable,
  DateRangePicker,
  DocumentPicker,
  FileInput,
  IconPicker,
  Popover,
  Stepper,
  Table,
  Tooltip,
  Wizard,
  formatFileSize,
} from '../index';
import { CoreUIProvider } from '../theme/CoreUIProvider';
import { darkColors, lightColors } from '../tokens/theme';

function flattenStyle(style: unknown): Record<string, unknown> {
  if (!style) return {};
  if (typeof style === 'function') {
    return flattenStyle(style({ pressed: false }));
  }
  if (Array.isArray(style)) {
    return Object.assign({}, ...style.map(flattenStyle));
  }
  return typeof style === 'object' ? (style as Record<string, unknown>) : {};
}

function renderWithMode(ui: React.ReactElement, mode: 'light' | 'dark' = 'light') {
  return render(<CoreUIProvider initialMode={mode}>{ui}</CoreUIProvider>);
}

describe('Lote 2 (P1)', () => {
  describe('DateRangePicker', () => {
    it('renders selected range and supports presets, apply, and clear', () => {
      const onChange = jest.fn();
      const start = new Date(2026, 5, 10);
      const end = new Date(2026, 5, 15);
      const { getByTestId, getByText } = renderWithMode(
        <DateRangePicker
          testID="drp"
          label="Periodo"
          clearable
          defaultValue={{ start, end }}
          presets={[
            {
              key: 'week',
              label: 'Esta semana',
              range: { start: new Date(2026, 5, 1), end: new Date(2026, 5, 7) },
            },
          ]}
          onChange={onChange}
        />,
      );

      expect(getByText('10/06/2026 - 15/06/2026')).toBeTruthy();

      fireEvent.press(getByTestId('drp'));
      fireEvent.press(getByTestId('drp-preset-week'));
      fireEvent.press(getByTestId('drp-apply'));

      expect(onChange).toHaveBeenCalledWith({
        start: new Date(2026, 5, 1),
        end: new Date(2026, 5, 7),
      });

      fireEvent.press(getByTestId('drp'));
      fireEvent.press(getByTestId('drp-clear'));
      expect(onChange).toHaveBeenLastCalledWith({ start: null, end: null });
    });
  });

  describe('DocumentPicker / FileInput', () => {
    it('formats file sizes cleanly', () => {
      expect(formatFileSize(512)).toBe('512 B');
      expect(formatFileSize(2048)).toBe('2.0 KB');
      expect(formatFileSize(3 * 1024 * 1024)).toBe('3.0 MB');
    });

    it('renders badges, progress, error state and fires pick/retry/remove callbacks', () => {
      const onPickPress = jest.fn();
      const onRemove = jest.fn();
      const onRetry = jest.fn();

      expect(FileInput).toBe(DocumentPicker);

      const { getByTestId, getByText } = renderWithMode(
        <DocumentPicker
          testID="doc"
          label="Documentos"
          acceptLabel="PDF, CSV, XLSX"
          onPickPress={onPickPress}
          onRemove={onRemove}
          onRetry={onRetry}
          items={[
            { id: '1', name: 'ventas.csv', size: 2048, status: 'uploading', progress: 60 },
            {
              id: '2',
              name: 'contrato.pdf',
              size: 1024 * 1024,
              status: 'error',
              errorText: 'Fallo de red',
            },
          ]}
        />,
        'dark',
      );

      expect(getByText('CSV')).toBeTruthy();
      expect(getByText('PDF')).toBeTruthy();
      expect(getByText('2.0 KB')).toBeTruthy();
      expect(getByText('Fallo de red')).toBeTruthy();
      expect(getByTestId('doc-progress-1')).toBeTruthy();

      const retryStyle = flattenStyle(getByTestId('doc-retry-2').props.style);
      expect(retryStyle.minHeight).toBe(44);
      expect(retryStyle.minWidth).toBe(44);

      fireEvent.press(getByTestId('doc-pick'));
      fireEvent.press(getByTestId('doc-retry-2'));
      fireEvent.press(getByTestId('doc-remove-1'));

      expect(onPickPress).toHaveBeenCalledTimes(1);
      expect(onRetry).toHaveBeenCalledWith('2');
      expect(onRemove).toHaveBeenCalledWith('1');
    });
  });

  describe('Popover & Tooltip', () => {
    it('opens popover on trigger press and closes on backdrop press', () => {
      const onOpenChange = jest.fn();
      const { getByTestId, getByText } = renderWithMode(
        <Popover testID="pop" trigger={<Text>Abrir</Text>} onOpenChange={onOpenChange}>
          <Text>Contenido contextual</Text>
        </Popover>,
        'light',
      );

      fireEvent.press(getByTestId('pop-trigger'));
      expect(onOpenChange).toHaveBeenCalledWith(true);
      expect(getByText('Contenido contextual')).toBeTruthy();

      const contentStyle = flattenStyle(getByTestId('pop-content').props.style);
      expect(contentStyle.backgroundColor).toBe(lightColors.base100);

      fireEvent.press(getByTestId('pop-backdrop'));
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('renders Tooltip with neutral high-contrast colors in dark mode', () => {
      const { getByTestId, getByText } = renderWithMode(
        <Tooltip testID="tip" content="Ayuda rápida">
          <Text>?</Text>
        </Tooltip>,
        'dark',
      );

      fireEvent.press(getByTestId('tip-trigger'));
      expect(getByText('Ayuda rápida')).toBeTruthy();
      const tipStyle = flattenStyle(getByTestId('tip-content').props.style);
      expect(tipStyle.backgroundColor).toBe(darkColors.neutral);
    });
  });

  describe('Stepper & Wizard', () => {
    it('renders step states and navigates Wizard with back/next/finish', () => {
      const onFinish = jest.fn();
      const onStepPress = jest.fn();

      const stepper = renderWithMode(
        <Stepper
          testID="st"
          activeStep={1}
          onStepPress={onStepPress}
          steps={[
            { key: 'a', title: 'Datos' },
            { key: 'b', title: 'Pago' },
            { key: 'c', title: 'Error', status: 'error' },
          ]}
        />,
      );

      const completedStyle = flattenStyle(stepper.getByTestId('st-indicator-0').props.style);
      const activeStyle = flattenStyle(stepper.getByTestId('st-indicator-1').props.style);
      const errorStyle = flattenStyle(stepper.getByTestId('st-indicator-2').props.style);
      expect(completedStyle.backgroundColor).toBe(lightColors.success);
      expect(activeStyle.backgroundColor).toBe(lightColors.primary);
      expect(errorStyle.backgroundColor).toBe(lightColors.errorFocus);

      fireEvent.press(stepper.getByTestId('st-step-0'));
      expect(onStepPress).toHaveBeenCalledWith(0);

      const wizard = renderWithMode(
        <Wizard
          testID="wiz"
          onFinish={onFinish}
          steps={[
            { key: 's1', title: 'Paso 1', content: <Text>Contenido 1</Text> },
            { key: 's2', title: 'Paso 2', content: <Text>Contenido 2</Text> },
          ]}
        />,
      );

      expect(wizard.getByText('Contenido 1')).toBeTruthy();
      fireEvent.press(wizard.getByTestId('wiz-next'));
      expect(wizard.getByText('Contenido 2')).toBeTruthy();
      fireEvent.press(wizard.getByTestId('wiz-finish'));
      expect(onFinish).toHaveBeenCalledTimes(1);
    });
  });

  describe('ColorPicker, IconPicker & ColorIconPicker', () => {
    it('enforces 44x44 touch targets and updates selection', () => {
      const onChange = jest.fn();
      const icons = [
        { value: 'star', label: 'Estrella', icon: '★' },
        { value: 'home', label: 'Inicio', icon: '⌂' },
      ];

      const { getByTestId } = renderWithMode(
        <ColorIconPicker testID="cip" label="Categoría" icons={icons} onChange={onChange} />,
        'light',
      );

      const swatchStyle = flattenStyle(getByTestId('cip-color-swatch-success').props.style);
      expect(swatchStyle.minWidth).toBe(44);
      expect(swatchStyle.minHeight).toBe(44);

      const iconStyle = flattenStyle(getByTestId('cip-icon-icon-home').props.style);
      expect(iconStyle.minWidth).toBe(44);
      expect(iconStyle.minHeight).toBe(44);

      fireEvent.press(getByTestId('cip-color-swatch-success'));
      expect(onChange).toHaveBeenCalledWith({ color: 'success', icon: 'star' });

      fireEvent.press(getByTestId('cip-icon-icon-home'));
      expect(onChange).toHaveBeenLastCalledWith({ color: 'success', icon: 'home' });

      expect(ColorPicker).toBeDefined();
      expect(IconPicker).toBeDefined();
    });

    it('supports fullWidth, columns, and maxHeight on IconPicker', () => {
      const onChange = jest.fn();
      const icons = [
        { value: 'a', label: 'A', icon: '★' },
        { value: 'b', label: 'B', icon: '⌂' },
        { value: 'c', label: 'C', icon: '♥' },
        { value: 'd', label: 'D', icon: '⚡' },
      ];

      const { getByTestId } = renderWithMode(
        <IconPicker
          testID="ip"
          options={icons}
          fullWidth
          columns={3}
          maxHeight={140}
          onChange={onChange}
        />,
      );

      const gridStyle = flattenStyle(getByTestId('ip-grid').props.style);
      expect(gridStyle.width).toBe('100%');

      const scrollStyle = flattenStyle(getByTestId('ip-scroll').props.style);
      expect(scrollStyle.maxHeight).toBe(140);

      const tileStyle = flattenStyle(getByTestId('ip-icon-a').props.style);
      expect(tileStyle.width).toBe('100%');
      expect(tileStyle.minHeight).toBe(44);
      expect(tileStyle.height).toBe(44);

      fireEvent.press(getByTestId('ip-icon-d'));
      expect(onChange).toHaveBeenCalledWith('d');
    });

    it('supports fullWidth and columns on ColorPicker with centered cells', () => {
      const onChange = jest.fn();
      const { getByTestId } = renderWithMode(
        <ColorPicker testID="cp" fullWidth columns={4} onChange={onChange} />,
      );

      const gridStyle = flattenStyle(getByTestId('cp-grid').props.style);
      expect(gridStyle.width).toBe('100%');

      const cellStyle = flattenStyle(getByTestId('cp-cell-primary').props.style);
      expect(cellStyle.flex).toBe(1);
      expect(cellStyle.alignItems).toBe('center');

      const swatchStyle = flattenStyle(getByTestId('cp-swatch-primary').props.style);
      expect(swatchStyle.width).toBe(44);
      expect(swatchStyle.height).toBe(44);

      fireEvent.press(getByTestId('cp-swatch-error'));
      expect(onChange).toHaveBeenCalledWith('error');
    });

    it('forwards fullWidth to ColorPicker and IconPicker inside ColorIconPicker', () => {
      const icons = [{ value: 'star', label: 'Estrella', icon: '★' }];
      const { getByTestId } = renderWithMode(
        <ColorIconPicker
          testID="cip-fw"
          icons={icons}
          fullWidth
          colorColumns={4}
          iconColumns={3}
          iconMaxHeight={120}
        />,
      );

      expect(flattenStyle(getByTestId('cip-fw-color-grid').props.style).width).toBe('100%');
      expect(flattenStyle(getByTestId('cip-fw-icon-grid').props.style).width).toBe('100%');
      expect(flattenStyle(getByTestId('cip-fw-icon-scroll').props.style).maxHeight).toBe(120);
      expect(flattenStyle(getByTestId('cip-fw-icon-icon-star').props.style).width).toBe('100%');
    });
  });

  describe('Table / DataTable', () => {
    it('renders tabular-nums numeric columns, selectable rows, and empty state', () => {
      expect(DataTable).toBe(Table);

      const onRowPress = jest.fn();
      const columns = [
        { key: 'name', header: 'Producto' },
        { key: 'amount', header: 'Monto', numeric: true },
      ];
      const rows = [
        { id: '1', name: 'Café', amount: '120.50' },
        { id: '2', name: 'Té', amount: '80.00' },
      ];

      const { getByTestId, getByText } = renderWithMode(
        <Table
          testID="tbl"
          columns={columns}
          data={rows}
          keyExtractor={(item) => item.id}
          stickyHeader
          horizontalScroll
          selectedKeys={['1']}
          onRowPress={onRowPress}
        />,
        'dark',
      );

      expect(getByTestId('tbl-header')).toBeTruthy();
      expect(getByTestId('tbl-body-scroll')).toBeTruthy();
      const amountStyle = flattenStyle(getByText('120.50').props.style);
      expect(amountStyle.fontVariant).toEqual(['tabular-nums']);

      expect(getByTestId('tbl-row-1').props.accessibilityState).toEqual({ selected: true });
      fireEvent.press(getByTestId('tbl-row-2'));
      expect(onRowPress).toHaveBeenCalledWith(rows[1], '2');

      const empty = renderWithMode(
        <Table
          testID="tbl-empty-case"
          columns={columns}
          data={[]}
          keyExtractor={(item: { id: string }) => item.id}
          emptyTitle="Sin datos"
          emptyDescription="Agrega un registro"
        />,
      );
      expect(empty.getByText('Sin datos')).toBeTruthy();
      expect(empty.getByText('Agrega un registro')).toBeTruthy();
    });
  });
});
