import { createContext } from 'react';

import type { ColorSchemeMode, CoreUITheme, ResolvedColorScheme } from '../tokens/theme';

export interface CoreUIContextValue {
  theme: CoreUITheme;
  mode: ColorSchemeMode;
  resolvedScheme: ResolvedColorScheme;
  isDark: boolean;
  setMode: (mode: ColorSchemeMode) => void;
  toggleMode: () => void;
}

export const CoreUIContext = createContext<CoreUIContextValue | null>(null);
