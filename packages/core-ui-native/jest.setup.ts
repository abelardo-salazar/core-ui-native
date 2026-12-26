import React from 'react';
import { View } from 'react-native';

const originalConsoleError = console.error.bind(console);
console.error = (...args: unknown[]) => {
  const first = args[0];
  if (typeof first === 'string' && first.includes('react-test-renderer is deprecated')) {
    return;
  }
  originalConsoleError(...args);
};

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }: { children: React.ReactNode }) =>
    React.createElement(View, { testID: 'safe-area-provider' }, children),
  SafeAreaView: ({ children, ...props }: Record<string, unknown>) =>
    React.createElement(View, props, children),
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));
