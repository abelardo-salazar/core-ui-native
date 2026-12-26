import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { render } from '@testing-library/react-native';

import { CoreUIProvider } from '../theme/CoreUIProvider';
import { mergeTheme } from '../theme/mergeTheme';
import { darkTheme, lightTheme, motion, zIndex } from '../tokens/theme';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { FAB } from '../components/FAB';
import { OTPInput } from '../components/OTPInput';
import { StickyBottomBar } from '../components/StickyBottomBar';
import { Toast } from '../components/Toast';

function flattenStyle(input: unknown): Record<string, unknown> {
  const resolved =
    typeof input === 'function'
      ? (input as (state: { pressed: boolean }) => unknown)({ pressed: false })
      : input;
  if (Array.isArray(resolved)) {
    return resolved.reduce<Record<string, unknown>>(
      (acc, item) => ({ ...acc, ...flattenStyle(item) }),
      {},
    );
  }
  if (resolved && typeof resolved === 'object') {
    return resolved as Record<string, unknown>;
  }
  return {};
}

describe('Design system audit improvements', () => {
  it('exposes shadows, zIndex, motion, and colors.overlay on light and dark themes', () => {
    expect(lightTheme.shadows.sm.elevation).toBe(2);
    expect(darkTheme.shadows.sm.shadowOpacity).toBeGreaterThan(lightTheme.shadows.sm.shadowOpacity);
    expect(lightTheme.zIndex).toEqual(zIndex);
    expect(lightTheme.motion).toEqual(motion);
    expect(lightTheme.colors.overlay).toBe('rgba(0, 0, 0, 0.45)');
    expect(darkTheme.colors.overlay).toBe('rgba(0, 0, 0, 0.65)');
  });

  it('deep-merges shadows, zIndex, motion, and overlay overrides without mutating base theme', () => {
    const merged = mergeTheme(lightTheme, {
      colors: { overlay: 'rgba(0, 0, 0, 0.8)' },
      shadows: { md: { elevation: 10, shadowOffset: { height: 6 } } },
      zIndex: { toast: 999 },
      motion: { fast: 100 },
    });

    expect(merged.colors.overlay).toBe('rgba(0, 0, 0, 0.8)');
    expect(merged.shadows.md.elevation).toBe(10);
    expect(merged.shadows.md.shadowOffset).toEqual({ width: 0, height: 6 });
    expect(merged.zIndex.toast).toBe(999);
    expect(merged.motion.fast).toBe(100);

    // Base theme remains immutable.
    expect(lightTheme.colors.overlay).toBe('rgba(0, 0, 0, 0.45)');
    expect(lightTheme.shadows.md.elevation).toBe(4);
    expect(lightTheme.zIndex.toast).toBe(300);
    expect(lightTheme.motion.fast).toBe(150);
  });

  it('marks Button spinner and icon slots hidden from assistive tech', () => {
    const { UNSAFE_getByType, getByTestId } = render(
      <CoreUIProvider>
        <Button testID="btn" loading leftIcon={<Text>L</Text>} rightIcon={<Text>R</Text>}>
          Guardando
        </Button>
      </CoreUIProvider>,
    );

    const button = getByTestId('btn');
    expect(button.props.accessibilityState).toMatchObject({ busy: true, disabled: true });

    const spinner = UNSAFE_getByType(ActivityIndicator);
    expect(spinner.props.accessibilityElementsHidden).toBe(true);
    expect(spinner.props.importantForAccessibility).toBe('no');
  });

  it('marks FAB spinner and icon slot hidden and uses theme.shadows.md', () => {
    const { getByTestId, UNSAFE_getByType } = render(
      <CoreUIProvider>
        <FAB testID="fab" icon={<Text>+</Text>} loading accessibilityLabel="Crear" />
      </CoreUIProvider>,
    );

    const fab = getByTestId('fab');
    expect(flattenStyle(fab.props.style).elevation).toBe(lightTheme.shadows.md.elevation);

    const spinner = UNSAFE_getByType(ActivityIndicator);
    expect(spinner.props.accessibilityElementsHidden).toBe(true);
    expect(spinner.props.importantForAccessibility).toBe('no');
  });

  it('hides decorative OTPInput digit cells from screen readers', () => {
    const { UNSAFE_getAllByType, getByTestId } = render(
      <CoreUIProvider>
        <OTPInput testID="otp" length={4} value="12" onChangeText={() => {}} label="Código" />
      </CoreUIProvider>,
    );

    expect(getByTestId('otp').props.accessibilityLabel).toBe('Código');
    const hiddenCells = UNSAFE_getAllByType(View).filter(
      (view) =>
        view.props.accessibilityElementsHidden === true &&
        view.props.importantForAccessibility === 'no-hide-descendants',
    );
    expect(hiddenCells).toHaveLength(4);
  });

  it('applies theme.shadows overrides to Card, StickyBottomBar, and Toast', () => {
    const { getByTestId } = render(
      <CoreUIProvider
        lightThemeOverride={{
          shadows: {
            sm: { elevation: 7 },
            md: { elevation: 9 },
          },
        }}
      >
        <Card testID="card" variant="elevated">
          <Text>Card</Text>
        </Card>
        <StickyBottomBar testID="bar" elevated>
          <Text>Bar</Text>
        </StickyBottomBar>
        <Toast testID="toast" title="Listo" />
      </CoreUIProvider>,
    );

    expect(flattenStyle(getByTestId('card').props.style).elevation).toBe(7);
    expect(flattenStyle(getByTestId('bar').props.style).elevation).toBe(9);
    expect(flattenStyle(getByTestId('toast').props.style).elevation).toBe(9);
  });
});
