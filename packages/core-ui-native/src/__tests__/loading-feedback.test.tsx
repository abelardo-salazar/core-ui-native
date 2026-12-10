import React from 'react';
import { act, fireEvent, render } from '@testing-library/react-native';

import { Button } from '../components/Button';
import { Progress } from '../components/Progress';
import { ProgressRing } from '../components/ProgressRing';
import { Skeleton } from '../components/Skeleton';
import { ToastProvider, useToast } from '../components/Toast';
import { CoreUIProvider } from '../theme/CoreUIProvider';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider initialMode="light">{ui}</CoreUIProvider>);
}

function ToastHarness() {
  const { show, dismissAll } = useToast();
  return (
    <>
      <Button
        testID="show-toast"
        onPress={() =>
          show({
            title: 'Guardado',
            description: 'Cambios aplicados',
            tone: 'success',
            duration: 2000,
          })
        }
      >
        Mostrar
      </Button>
      <Button testID="clear-toasts" onPress={dismissAll}>
        Limpiar
      </Button>
    </>
  );
}

describe('Capa 2: Loading & Feedback', () => {
  describe('Skeleton', () => {
    it('renders hidden from accessibility tree and supports multi-line text', () => {
      const { getByTestId } = renderWithTheme(
        <Skeleton testID="text-skeleton" variant="text" lines={3} />,
      );

      expect(
        getByTestId('text-skeleton', { includeHiddenElements: true }).props
          .accessibilityElementsHidden,
      ).toBe(true);
    });
  });

  describe('Progress', () => {
    it('clamps value and exposes progressbar accessibilityValue', () => {
      const { getByTestId, getByText } = renderWithTheme(
        <Progress testID="upload-progress" value={150} max={100} label="Subida" showValue />,
      );

      expect(getByText('100%')).toBeTruthy();
      expect(getByTestId('upload-progress').props.accessibilityRole).toBe('progressbar');
      expect(getByTestId('upload-progress').props.accessibilityValue).toEqual({
        min: 0,
        max: 100,
        now: 100,
      });
    });

    it('supports indeterminate mode', () => {
      const { getByTestId } = renderWithTheme(<Progress testID="indeterminate" indeterminate />);
      expect(getByTestId('indeterminate').props.accessibilityState).toEqual({ busy: true });
    });
  });

  describe('ProgressRing', () => {
    it('renders percentage and progressbar semantics', () => {
      const { getByTestId, getByText } = renderWithTheme(
        <ProgressRing testID="ring" value={75} max={100} showValue label="Meta" />,
      );

      expect(getByText('75%')).toBeTruthy();
      expect(getByText('Meta')).toBeTruthy();
      expect(getByTestId('ring').props.accessibilityValue).toEqual({
        min: 0,
        max: 100,
        now: 75,
      });
    });
  });

  describe('ToastProvider & useToast', () => {
    it('shows, auto-dismisses, and clears toasts', () => {
      jest.useFakeTimers();

      const { getByTestId, getByText, queryByText } = renderWithTheme(
        <ToastProvider maxVisible={2}>
          <ToastHarness />
        </ToastProvider>,
      );

      fireEvent.press(getByTestId('show-toast'));
      expect(getByText('Guardado')).toBeTruthy();

      act(() => {
        jest.advanceTimersByTime(2000);
      });
      expect(queryByText('Guardado')).toBeNull();

      fireEvent.press(getByTestId('show-toast'));
      expect(getByText('Guardado')).toBeTruthy();
      fireEvent.press(getByTestId('clear-toasts'));
      expect(queryByText('Guardado')).toBeNull();

      jest.useRealTimers();
    });
  });
});
