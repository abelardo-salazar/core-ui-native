import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';

import { CoreUIProvider } from '../../../theme/CoreUIProvider';
import { lightColors } from '../../../tokens/theme';
import { contrastRatio } from '../../../utils/contrast';
import { IconBadge } from '../IconBadge';

function renderWithTheme(ui: React.ReactElement) {
  return render(<CoreUIProvider>{ui}</CoreUIProvider>);
}

describe('IconBadge solid prop and automatic contrast', () => {
  it('uses semantic -content token when solid={true} without custom color', () => {
    let resolvedColor = '';
    const { getByTestId } = renderWithTheme(
      <IconBadge
        testID="badge"
        solid
        tone="primary"
        icon={({ color }) => {
          resolvedColor = color;
          return <Text>*</Text>;
        }}
      />,
    );

    const badge = getByTestId('badge');
    const styleList = Array.isArray(badge.props.style) ? badge.props.style : [badge.props.style];
    expect(styleList).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          backgroundColor: lightColors.primary,
          borderWidth: 0,
        }),
      ]),
    );
    expect(resolvedColor).toBe(lightColors.primaryContent);
  });

  it('computes WCAG AA dark foreground on light custom solid color', () => {
    let resolvedColor = '';
    const bg = '#facc15';
    renderWithTheme(
      <IconBadge
        solid
        color={bg}
        icon={({ color }) => {
          resolvedColor = color;
          return <Text>*</Text>;
        }}
      />,
    );

    const ratio = contrastRatio(resolvedColor, bg);
    expect(ratio).not.toBeNull();
    expect(ratio!).toBeGreaterThanOrEqual(4.5);
    expect(resolvedColor).toBe('#111827');
  });

  it('computes WCAG AA light foreground on dark custom solid color', () => {
    let resolvedColor = '';
    const bg = '#1e3a8a';
    renderWithTheme(
      <IconBadge
        solid
        color={bg}
        icon={({ color }) => {
          resolvedColor = color;
          return <Text>*</Text>;
        }}
      />,
    );

    const ratio = contrastRatio(resolvedColor, bg);
    expect(ratio).not.toBeNull();
    expect(ratio!).toBeGreaterThanOrEqual(4.5);
    expect(resolvedColor).toBe('#ffffff');
  });

  it('supports custom color in soft mode', () => {
    let resolvedColor = '';
    const custom = '#1e3a8a';
    renderWithTheme(
      <IconBadge
        solid={false}
        color={custom}
        icon={({ color }) => {
          resolvedColor = color;
          return <Text>*</Text>;
        }}
      />,
    );

    expect(resolvedColor).toBe(custom);
  });
});
