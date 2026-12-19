import React from 'react';
import type { View } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import {
  ChecklistCard,
  Coachmark,
  ContextualHelp,
  OnboardingChecklist,
  SpotlightTour,
} from '../index';
import * as tourSubpath from '../tour';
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

describe('Lote 3 (P2)', () => {
  describe('ContextualHelp', () => {
    it('renders accessible 44x44 trigger and opens popover with title, description and tip', () => {
      const onOpenChange = jest.fn();
      const { getByTestId, getByText } = renderWithMode(
        <ContextualHelp
          testID="help"
          title="Saldo disponible"
          description="Monto que puedes transferir hoy."
          tip="Los pagos pendientes se reflejan en 24h."
          onOpenChange={onOpenChange}
        />,
      );

      const trigger = getByTestId('help-trigger');
      const triggerStyle = flattenStyle(trigger.props.style);
      expect(triggerStyle.minWidth).toBe(44);
      expect(triggerStyle.minHeight).toBe(44);

      fireEvent.press(trigger);
      expect(onOpenChange).toHaveBeenCalledWith(true);
      expect(getByText('Saldo disponible')).toBeTruthy();
      expect(getByText('Monto que puedes transferir hoy.')).toBeTruthy();
      expect(getByTestId('help-tip')).toBeTruthy();
      expect(getByText('Consejo')).toBeTruthy();
      expect(getByText('Los pagos pendientes se reflejan en 24h.')).toBeTruthy();
    });

    it('supports BottomSheet mode and dark theme colors', () => {
      const onOpenChange = jest.fn();
      const { getByTestId, getByText } = renderWithMode(
        <ContextualHelp
          testID="help-sheet"
          mode="sheet"
          title="Límite diario"
          description="Puedes ajustarlo en configuración."
          tip="La verificación aumenta tu límite."
          onOpenChange={onOpenChange}
        />,
        'dark',
      );

      const trigger = getByTestId('help-sheet-trigger');
      expect(trigger.props.accessibilityRole).toBe('button');
      expect(trigger.props.accessibilityLabel).toBe('Ayuda: Límite diario');

      fireEvent.press(trigger);
      expect(onOpenChange).toHaveBeenCalledWith(true);
      expect(getByText('Límite diario')).toBeTruthy();
      expect(getByText('Puedes ajustarlo en configuración.')).toBeTruthy();

      const tipStyle = flattenStyle(getByTestId('help-sheet-tip').props.style);
      expect(tipStyle.backgroundColor).toBe(darkColors.base200);
      expect(tipStyle.borderLeftColor).toBe(darkColors.info);
    });
  });

  describe('ChecklistCard / OnboardingChecklist', () => {
    const steps = [
      { id: 'profile', title: 'Completa tu perfil', completed: true },
      { id: 'bank', title: 'Vincula tu cuenta', description: 'Banco local', completed: false, actionLabel: 'Ir' },
      { id: 'verify', title: 'Verifica tu identidad', completed: false },
    ];

    it('exposes OnboardingChecklist alias, counter, progress and callbacks', () => {
      expect(OnboardingChecklist).toBe(ChecklistCard);

      const onStepPress = jest.fn();
      const onDismiss = jest.fn();

      const { getByTestId, getByText } = renderWithMode(
        <ChecklistCard
          testID="checklist"
          title="Primeros pasos"
          subtitle="Configura tu espacio"
          steps={steps}
          onStepPress={onStepPress}
          onDismiss={onDismiss}
        />,
      );

      expect(getByText('1/3')).toBeTruthy();
      const progress = getByTestId('checklist-progress');
      expect(progress.props.accessibilityRole).toBe('progressbar');
      expect(progress.props.accessibilityValue).toEqual({ min: 0, max: 3, now: 1 });

      const completedStep = getByTestId('checklist-step-profile');
      expect(completedStep.props.accessibilityState).toEqual({ checked: true, disabled: false });

      const pendingStep = getByTestId('checklist-step-bank');
      expect(pendingStep.props.accessibilityState).toEqual({ checked: false, disabled: false });
      fireEvent.press(pendingStep);
      expect(onStepPress).toHaveBeenCalledWith(steps[1], 1);

      const dismissButton = getByTestId('checklist-dismiss');
      expect(dismissButton.props.accessibilityRole).toBe('button');
      expect(dismissButton.props.accessibilityLabel).toBe('Descartar');
      fireEvent.press(dismissButton);
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it('applies light and dark theme surfaces', () => {
      const light = renderWithMode(
        <ChecklistCard testID="card" title="Inicio" steps={steps} />,
        'light',
      );
      expect(flattenStyle(light.getByTestId('card').props.style).backgroundColor).toBe(
        lightColors.base200,
      );

      const dark = renderWithMode(
        <ChecklistCard testID="card" title="Inicio" steps={steps} />,
        'dark',
      );
      expect(flattenStyle(dark.getByTestId('card').props.style).backgroundColor).toBe(
        darkColors.base200,
      );
    });
  });

  describe('SpotlightTour / Coachmark', () => {
    it('exports Coachmark alias and ./tour subpath', () => {
      expect(Coachmark).toBe(SpotlightTour);
      expect(tourSubpath.SpotlightTour).toBe(SpotlightTour);
      expect(tourSubpath.Coachmark).toBe(Coachmark);
    });

    it('measures target via measureInWindow and navigates Anterior/Siguiente/Finalizar', () => {
      const mockMeasureInWindow = jest.fn((cb: (x: number, y: number, w: number, h: number) => void) => {
        cb(20, 100, 120, 48);
      });
      const targetRef = {
        current: { measureInWindow: mockMeasureInWindow } as unknown as View,
      };

      const onStepChange = jest.fn();
      const onFinish = jest.fn();
      const onClose = jest.fn();

      const steps = [
        { id: 'one', title: 'Paso uno', description: 'Primero mira aquí.', targetRef },
        { id: 'two', title: 'Paso dos', description: 'Luego pulsa aquí.' },
      ];

      const { getByTestId, getByText } = renderWithMode(
        <SpotlightTour
          testID="tour"
          visible
          steps={steps}
          onStepChange={onStepChange}
          onFinish={onFinish}
          onClose={onClose}
        />,
      );

      expect(mockMeasureInWindow).toHaveBeenCalledTimes(1);
      expect(getByTestId('tour-spotlight')).toBeTruthy();
      expect(getByText('1 de 2')).toBeTruthy();
      expect(getByText('Paso uno')).toBeTruthy();

      fireEvent.press(getByTestId('tour-next'));
      expect(onStepChange).toHaveBeenCalledWith(1, steps[1]);
      expect(getByText('2 de 2')).toBeTruthy();
      expect(getByText('Paso dos')).toBeTruthy();

      fireEvent.press(getByTestId('tour-prev'));
      expect(onStepChange).toHaveBeenCalledWith(0, steps[0]);
      expect(getByText('Paso uno')).toBeTruthy();

      fireEvent.press(getByTestId('tour-next'));
      fireEvent.press(getByTestId('tour-next'));
      expect(onFinish).toHaveBeenCalledTimes(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('fires onSkip and onClose when Omitir is pressed in dark mode', () => {
      const onSkip = jest.fn();
      const onClose = jest.fn();
      const steps = [
        { id: 'only', title: 'Bienvenido', description: 'Explora la app.' },
      ];

      const { getByTestId } = renderWithMode(
        <SpotlightTour
          testID="tour"
          visible
          steps={steps}
          onSkip={onSkip}
          onClose={onClose}
        />,
        'dark',
      );

      const skipBtn = getByTestId('tour-skip');
      expect(skipBtn.props.accessibilityRole).toBe('button');
      fireEvent.press(skipBtn);

      expect(onSkip).toHaveBeenCalledWith(0, steps[0]);
      expect(onClose).toHaveBeenCalledTimes(1);

      const cardStyle = flattenStyle(getByTestId('tour-card').props.style);
      expect(cardStyle.backgroundColor).toBe(darkColors.base100);
    });
  });
});
