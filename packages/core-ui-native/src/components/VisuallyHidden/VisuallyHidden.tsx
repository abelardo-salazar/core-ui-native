import React, { type ReactNode } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

export interface VisuallyHiddenProps extends ViewProps {
  children: ReactNode;
}

/**
 * Hides content visually while keeping it accessible to screen readers
 * (VoiceOver and TalkBack).
 */
export function VisuallyHidden({ children, style, ...rest }: VisuallyHiddenProps) {
  return (
    <View style={[styles.hidden, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  hidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    overflow: 'hidden',
    opacity: 0,
  },
});
