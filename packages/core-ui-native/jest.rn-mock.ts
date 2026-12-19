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
export const RefreshControl = createMockComponent('RefreshControl');
export const KeyboardAvoidingView = createMockComponent('KeyboardAvoidingView');
export const Pressable = createMockComponent('Pressable');
export const StatusBar = createMockComponent('StatusBar');
export const TextInput = createMockComponent('TextInput');
export const ActivityIndicator = createMockComponent('ActivityIndicator');
export const Image = createMockComponent('Image');

export const Modal = ({ visible = true, children, ...props }: Props & { visible?: boolean }) => {
  if (!visible) {
    return null;
  }
  return React.createElement('Modal', { visible, ...props }, children);
};

export const useWindowDimensions = () => ({
  width: 390,
  height: 844,
  scale: 2,
  fontScale: 1,
});

class MockAnimatedValue {
  private value: number;
  constructor(initialValue: number) {
    this.value = initialValue;
  }
  setValue(next: number) {
    this.value = next;
  }
  interpolate() {
    return this.value;
  }
}

const mockAnimation = {
  start: (cb?: (result: { finished: boolean }) => void) => {
    cb?.({ finished: true });
  },
  stop: () => {},
  reset: () => {},
};

export const Animated = {
  View: createMockComponent('Animated.View'),
  Value: MockAnimatedValue,
  timing: () => mockAnimation,
  spring: () => mockAnimation,
  sequence: () => mockAnimation,
  loop: () => mockAnimation,
  parallel: () => mockAnimation,
};

export const PanResponder = {
  create: () => ({
    panHandlers: {},
  }),
};

export const AccessibilityInfo = {
  isReduceMotionEnabled: () => Promise.resolve(false),
  announceForAccessibility: () => {},
  addEventListener: () => ({ remove: () => {} }),
};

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
