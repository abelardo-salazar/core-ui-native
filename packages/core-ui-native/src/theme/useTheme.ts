import { useContext } from 'react';

import { CoreUIContext, type CoreUIContextValue } from './CoreUIProvider';

/**
 * Returns the active Core UI theme and color scheme controls.
 * Must be called inside a `<CoreUIProvider>`.
 */
export function useTheme(): CoreUIContextValue {
  const context = useContext(CoreUIContext);
  if (!context) {
    throw new Error('useTheme must be used within a <CoreUIProvider>.');
  }
  return context;
}
