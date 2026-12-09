import React, { createContext, useCallback, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import {
  darkTheme,
  lightTheme,
  type ColorSchemeMode,
  type CoreUITheme,
  type CoreUIThemeOverride,
  type ResolvedColorScheme,
} from '../tokens/theme';
import { mergeTheme } from './mergeTheme';

export interface CoreUIContextValue {
  theme: CoreUITheme;
  mode: ColorSchemeMode;
  resolvedScheme: ResolvedColorScheme;
  isDark: boolean;
  setMode: (mode: ColorSchemeMode) => void;
  toggleMode: () => void;
}

export const CoreUIContext = createContext<CoreUIContextValue | null>(null);

export interface CoreUIProviderProps {
  /** Initial color scheme mode when uncontrolled. Defaults to `'system'`. */
  initialMode?: ColorSchemeMode;
  /** Controlled color scheme mode. */
  mode?: ColorSchemeMode;
  /** Callback invoked when the mode changes. */
  onModeChange?: (mode: ColorSchemeMode) => void;
  /** Brand override applied to both light and dark themes. */
  themeOverride?: CoreUIThemeOverride;
  /** Brand override applied only when resolved scheme is `'light'`. */
  lightThemeOverride?: CoreUIThemeOverride;
  /** Brand override applied only when resolved scheme is `'dark'`. */
  darkThemeOverride?: CoreUIThemeOverride;
  children: ReactNode;
}

export function CoreUIProvider({
  initialMode = 'system',
  mode: controlledMode,
  onModeChange,
  themeOverride,
  lightThemeOverride,
  darkThemeOverride,
  children,
}: CoreUIProviderProps) {
  const systemScheme = useColorScheme();
  const [uncontrolledMode, setUncontrolledMode] = useState<ColorSchemeMode>(initialMode);

  const mode = controlledMode ?? uncontrolledMode;

  const resolvedScheme: ResolvedColorScheme =
    mode === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : mode;

  const isDark = resolvedScheme === 'dark';

  const setMode = useCallback(
    (nextMode: ColorSchemeMode) => {
      if (controlledMode === undefined) {
        setUncontrolledMode(nextMode);
      }
      onModeChange?.(nextMode);
    },
    [controlledMode, onModeChange],
  );

  const toggleMode = useCallback(() => {
    setMode(isDark ? 'light' : 'dark');
  }, [isDark, setMode]);

  const theme = useMemo(() => {
    const base = isDark ? darkTheme : lightTheme;
    const withSharedOverride = mergeTheme(base, themeOverride);
    const schemeOverride = isDark ? darkThemeOverride : lightThemeOverride;
    return mergeTheme(withSharedOverride, schemeOverride);
  }, [isDark, themeOverride, lightThemeOverride, darkThemeOverride]);

  const value = useMemo<CoreUIContextValue>(
    () => ({
      theme,
      mode,
      resolvedScheme,
      isDark,
      setMode,
      toggleMode,
    }),
    [theme, mode, resolvedScheme, isDark, setMode, toggleMode],
  );

  return <CoreUIContext.Provider value={value}>{children}</CoreUIContext.Provider>;
}
