import { useMemo } from 'react';
import { StyleSheet } from 'react-native';

import type { CoreUITheme } from '../tokens/theme';
import { useTheme } from './useTheme';

/**
 * Memoizes a `StyleSheet.create` result against the active `CoreUITheme`.
 */
export function useThemedStyles<T extends StyleSheet.NamedStyles<T>>(
  factory: (theme: CoreUITheme) => T,
): T {
  const { theme } = useTheme();
  return useMemo(() => StyleSheet.create(factory(theme)), [factory, theme]);
}
