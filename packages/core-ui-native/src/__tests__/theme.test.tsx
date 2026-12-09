import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';

import { CoreUIProvider } from '../theme/CoreUIProvider';
import { useTheme } from '../theme/useTheme';
import { darkColors, lightColors } from '../tokens/theme';

function ThemeProbe() {
  const { theme, mode, resolvedScheme, isDark, setMode, toggleMode } = useTheme();
  return (
    <>
      <Text testID="mode">{mode}</Text>
      <Text testID="scheme">{resolvedScheme}</Text>
      <Text testID="isDark">{String(isDark)}</Text>
      <Text testID="primary">{theme.colors.primary}</Text>
      <Pressable testID="set-dark" onPress={() => setMode('dark')} />
      <Pressable testID="toggle" onPress={toggleMode} />
    </>
  );
}

describe('CoreUIProvider & useTheme', () => {
  it('throws when useTheme is called outside CoreUIProvider', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<ThemeProbe />)).toThrow(
      'useTheme must be used within a <CoreUIProvider>.',
    );
    spy.mockRestore();
  });

  it('resolves light theme by default and supports setMode / toggleMode', () => {
    const { getByTestId } = render(
      <CoreUIProvider initialMode="light">
        <ThemeProbe />
      </CoreUIProvider>,
    );

    expect(getByTestId('mode').props.children).toBe('light');
    expect(getByTestId('scheme').props.children).toBe('light');
    expect(getByTestId('primary').props.children).toBe(lightColors.primary);

    fireEvent.press(getByTestId('set-dark'));
    expect(getByTestId('scheme').props.children).toBe('dark');
    expect(getByTestId('primary').props.children).toBe(darkColors.primary);

    fireEvent.press(getByTestId('toggle'));
    expect(getByTestId('scheme').props.children).toBe('light');
  });

  it('applies themeOverride without mutating base themes', () => {
    const { getByTestId } = render(
      <CoreUIProvider initialMode="light" themeOverride={{ colors: { primary: '#123456' } }}>
        <ThemeProbe />
      </CoreUIProvider>,
    );

    expect(getByTestId('primary').props.children).toBe('#123456');
    expect(lightColors.primary).toBe('#302b6e');
  });
});
