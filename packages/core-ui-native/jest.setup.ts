import React from 'react';
import { View } from 'react-native';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }: { children: React.ReactNode }) =>
    React.createElement(View, { testID: 'safe-area-provider' }, children),
  SafeAreaView: ({ children, ...props }: Record<string, unknown>) =>
    React.createElement(View, props, children),
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));
