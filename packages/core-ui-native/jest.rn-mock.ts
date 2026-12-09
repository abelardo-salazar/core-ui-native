import React from 'react';

type Props = Record<string, unknown> & { children?: React.ReactNode };

const createMockComponent = (name: string) => {
  const Component = ({ children, ...props }: Props) => React.createElement(name, props, children);
  Component.displayName = name;
  return Component;
};

export const View = createMockComponent('View');
export const Text = createMockComponent('Text');
export const ScrollView = createMockComponent('ScrollView');
export const KeyboardAvoidingView = createMockComponent('KeyboardAvoidingView');
export const Pressable = createMockComponent('Pressable');
export const StatusBar = createMockComponent('StatusBar');
export const TextInput = createMockComponent('TextInput');
export const ActivityIndicator = createMockComponent('ActivityIndicator');

export const Platform = {
  OS: 'ios' as const,
  select: <T>(obj: { ios?: T; android?: T; default?: T }): T | undefined => obj.ios ?? obj.default,
};

export const StyleSheet = {
  create: <T extends Record<string, unknown>>(styles: T): T => styles,
  hairlineWidth: 1,
  flatten: <T>(style: T): T => style,
};

let currentScheme: 'light' | 'dark' | null = 'light';
export const __setMockColorScheme = (scheme: 'light' | 'dark' | null): void => {
  currentScheme = scheme;
};
export const useColorScheme = (): 'light' | 'dark' | null => currentScheme;
