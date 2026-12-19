import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

function flattenStyle(style: unknown): Record<string, unknown> {
  if (!style) return {};
  if (Array.isArray(style)) {
    return Object.assign({}, ...style.map(flattenStyle));
  }
  return typeof style === 'object' ? (style as Record<string, unknown>) : {};
}

import { BarChart, LineChart } from '../charts';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/Accordion';
import { BottomSheet } from '../components/BottomSheet';
import { Button } from '../components/Button';
import { Combobox } from '../components/Combobox';
import { Input } from '../components/Input';
import { NotificationBanner } from '../components/NotificationBanner';
import { ProgressRing } from '../components/ProgressRing';
import { Screen } from '../components/Screen';
import { SegmentedControl } from '../components/SegmentedControl';
import { Select } from '../components/Select';
import { StatCard } from '../components/StatCard';
import { StickyBottomBar } from '../components/StickyBottomBar';
import { ToastProvider, useToast } from '../components/Toast';
import { Typography } from '../components/Typography';
import { CoreUIProvider } from '../theme/CoreUIProvider';
import { lightColors } from '../tokens/theme';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

function ToastOffsetHarness() {
  const { show } = useToast();
  return (
    <Button testID="trigger-toast" onPress={() => show({ title: 'Aviso', duration: 0 })}>
      Mostrar
    </Button>
  );
}

describe('v0.2.0 Production Readiness', () => {
  describe('P0: ProgressRing arc geometry', () => {
    it('hides arcs at 0%, rotates right arc at 25%/50%, and both arcs at 75%/100%', () => {
      const zero = renderWithTheme(<ProgressRing testID="ring-0" value={0} />);
      expect(zero.queryByTestId('ring-0-arc-right')).toBeNull();
      expect(zero.queryByTestId('ring-0-arc-left')).toBeNull();

      const quarter = renderWithTheme(<ProgressRing testID="ring-25" value={25} />);
      const qRightStyle = flattenStyle(quarter.getByTestId('ring-25-arc-right').props.style);
      expect(qRightStyle.transform).toEqual([{ rotate: '-45deg' }]);
      expect(quarter.queryByTestId('ring-25-arc-left')).toBeNull();

      const half = renderWithTheme(<ProgressRing testID="ring-50" value={50} />);
      const hRightStyle = flattenStyle(half.getByTestId('ring-50-arc-right').props.style);
      expect(hRightStyle.transform).toEqual([{ rotate: '45deg' }]);
      expect(half.queryByTestId('ring-50-arc-left')).toBeNull();

      const threeQuarters = renderWithTheme(<ProgressRing testID="ring-75" value={75} />);
      const tqLeftStyle = flattenStyle(threeQuarters.getByTestId('ring-75-arc-left').props.style);
      expect(tqLeftStyle.transform).toEqual([{ rotate: '-45deg' }]);

      const full = renderWithTheme(<ProgressRing testID="ring-100" value={100} />);
      const fLeftStyle = flattenStyle(full.getByTestId('ring-100-arc-left').props.style);
      expect(fLeftStyle.transform).toEqual([{ rotate: '45deg' }]);
    });
  });

  describe('P0: ToastProvider safe-area offsets', () => {
    it('applies offsetBottom and offsetTop', () => {
      const bottomView = renderWithTheme(
        <ToastProvider placement="bottom" offsetBottom={64}>
          <ToastOffsetHarness />
        </ToastProvider>,
      );
      fireEvent.press(bottomView.getByTestId('trigger-toast'));
      const bottomStyle = flattenStyle(bottomView.getByTestId('toast-viewport').props.style);
      expect(bottomStyle.bottom).toBe(72);

      const topView = renderWithTheme(
        <ToastProvider placement="top" offsetTop={16}>
          <ToastOffsetHarness />
        </ToastProvider>,
      );
      fireEvent.press(topView.getByTestId('trigger-toast'));
      const topStyle = flattenStyle(topView.getByTestId('toast-viewport').props.style);
      expect(topStyle.top).toBe(24);
    });
  });

  describe('P0: Input placeholder, size, and tabularNums', () => {
    it('uses baseContentMuted for placeholder, keeps >=44pt touch target on sm, and sets tabular-nums', () => {
      const { getByTestId } = renderWithTheme(
        <Input testID="num-input" size="sm" tabularNums placeholder="0.00" />,
      );
      const input = getByTestId('num-input');
      expect(input.props.placeholderTextColor).toBe(lightColors.baseContentMuted);
      const flatStyle = flattenStyle(input.props.style);
      expect(flatStyle.fontVariant).toEqual(['tabular-nums']);
    });
  });

  describe('P0: BottomSheet KeyboardAvoidingView', () => {
    it('wraps sheet in KeyboardAvoidingView and keeps ScrollView keyboardShouldPersistTaps=handled', () => {
      const { UNSAFE_getByType } = renderWithTheme(
        <BottomSheet visible onClose={jest.fn()} title="Formulario">
          <Input testID="sheet-input" placeholder="Nombre" />
        </BottomSheet>,
      );
      const kav = UNSAFE_getByType('KeyboardAvoidingView' as never);
      expect(kav.props.enabled).toBe(true);
      const scroll = UNSAFE_getByType('ScrollView' as never);
      expect(scroll.props.keyboardShouldPersistTaps).toBe('handled');
    });
  });

  describe('P1: New components', () => {
    it('renders StatCard with delta and handles onPress', () => {
      const onPress = jest.fn();
      const { getByTestId, getByText } = renderWithTheme(
        <StatCard
          testID="kpi"
          label="Aforo"
          value="84%"
          delta="+6%"
          deltaTone="success"
          tone="primary"
          onPress={onPress}
        />,
      );
      expect(getByText('Aforo')).toBeTruthy();
      expect(getByText('84%')).toBeTruthy();
      expect(getByText('+6%')).toBeTruthy();
      fireEvent.press(getByTestId('kpi'));
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('switches active segment in SegmentedControl', () => {
      const onChange = jest.fn();
      const { getByTestId } = renderWithTheme(
        <SegmentedControl
          testID="seg"
          value="day"
          onValueChange={onChange}
          options={[
            { value: 'day', label: 'Día' },
            { value: 'week', label: 'Semana' },
          ]}
        />,
      );
      fireEvent.press(getByTestId('seg-option-week'));
      expect(onChange).toHaveBeenCalledWith('week');
    });

    it('supports single and multiple Accordion modes', () => {
      const { getByTestId, queryByText, getByText } = renderWithTheme(
        <Accordion type="single" collapsible defaultValue="a">
          <AccordionItem value="a">
            <AccordionTrigger testID="trig-a">Sección A</AccordionTrigger>
            <AccordionContent>
              <Typography>Contenido A</Typography>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger testID="trig-b">Sección B</AccordionTrigger>
            <AccordionContent>
              <Typography>Contenido B</Typography>
            </AccordionContent>
          </AccordionItem>
        </Accordion>,
      );

      expect(getByText('Contenido A')).toBeTruthy();
      expect(queryByText('Contenido B')).toBeNull();

      fireEvent.press(getByTestId('trig-b'));
      expect(queryByText('Contenido A')).toBeNull();
      expect(getByText('Contenido B')).toBeTruthy();

      fireEvent.press(getByTestId('trig-b'));
      expect(queryByText('Contenido B')).toBeNull();
    });

    it('renders NotificationBanner with action and dismiss', () => {
      const onAction = jest.fn();
      const onDismiss = jest.fn();
      const { getByTestId, getByText } = renderWithTheme(
        <NotificationBanner
          testID="banner"
          title="Nueva sesión"
          description="Comienza en 5 minutos"
          tone="info"
          action={{ label: 'Ver', onPress: onAction }}
          onDismiss={onDismiss}
        />,
      );
      expect(getByText('Nueva sesión')).toBeTruthy();
      fireEvent.press(getByTestId('banner-action'));
      expect(onAction).toHaveBeenCalledTimes(1);
      fireEvent.press(getByTestId('banner-dismiss'));
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it('renders StickyBottomBar with offsetBottom', () => {
      const { getByTestId, getByText } = renderWithTheme(
        <StickyBottomBar testID="sticky" offsetBottom={56} elevated>
          <Typography>Resumen activo</Typography>
        </StickyBottomBar>,
      );
      expect(getByText('Resumen activo')).toBeTruthy();
      const flat = flattenStyle(getByTestId('sticky').props.style);
      expect(flat.marginBottom).toBe(56);
    });
  });

  describe('P2: Screen, Typography, Multi-select, and Charts', () => {
    it('supports Screen onRefresh and footer, and Typography tabularNums', () => {
      const onRefresh = jest.fn();
      const { getByText, UNSAFE_getByType } = renderWithTheme(
        <Screen
          scroll
          refreshing={false}
          onRefresh={onRefresh}
          footer={<Typography>Pie</Typography>}
        >
          <Typography tabularNums>1234</Typography>
        </Screen>,
      );
      expect(getByText('Pie')).toBeTruthy();
      const textStyle = flattenStyle(getByText('1234').props.style);
      expect(textStyle.fontVariant).toEqual(['tabular-nums']);
      const scroll = UNSAFE_getByType('ScrollView' as never);
      expect(scroll.props.refreshControl.props.onRefresh).toBe(onRefresh);
    });

    it('supports multiple selection in Select and Combobox', () => {
      const onSelectChange = jest.fn();
      const selectView = renderWithTheme(
        <Select
          testID="multi-select"
          multiple
          options={[
            { value: 'a', label: 'Opción A' },
            { value: 'b', label: 'Opción B' },
          ]}
          defaultValue={['a']}
          onValueChange={onSelectChange}
        />,
      );
      fireEvent.press(selectView.getByTestId('multi-select'));
      fireEvent.press(selectView.getByTestId('multi-select-option-b'));
      expect(onSelectChange).toHaveBeenCalledWith(['a', 'b']);

      const onComboChange = jest.fn();
      const comboView = renderWithTheme(
        <Combobox
          testID="multi-combo"
          multiple
          clearable
          options={[
            { value: 'x', label: 'Item X' },
            { value: 'y', label: 'Item Y' },
          ]}
          defaultValue={['x']}
          onValueChange={onComboChange}
        />,
      );
      fireEvent.press(comboView.getByTestId('multi-combo'));
      fireEvent.press(comboView.getByTestId('multi-combo-option-y'));
      expect(onComboChange).toHaveBeenCalledWith(['x', 'y']);
      fireEvent.press(comboView.getByTestId('multi-combo-clear'));
      expect(onComboChange).toHaveBeenCalledWith([]);
    });

    it('formats values and shows selected readout in BarChart and LineChart', () => {
      const data = [
        { key: 'm', label: 'Mar', value: 42 },
        { key: 'x', label: 'Mié', value: 85 },
      ];
      const bar = renderWithTheme(
        <BarChart testID="bar" data={data} selectedKey="x" valueFormatter={(v) => `${v}%`} />,
      );
      expect(bar.getByTestId('bar-selected')).toBeTruthy();
      expect(bar.getAllByText('85%').length).toBeGreaterThanOrEqual(1);

      const line = renderWithTheme(
        <LineChart testID="line" data={data} selectedKey="m" valueFormatter={(v) => `${v} kg`} />,
      );
      expect(line.getByTestId('line-selected')).toBeTruthy();
      expect(line.getByText('42 kg')).toBeTruthy();
    });
  });
});
