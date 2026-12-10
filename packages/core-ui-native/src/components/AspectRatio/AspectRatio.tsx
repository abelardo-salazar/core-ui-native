import React, { type ReactNode } from 'react';
import { View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';

export interface AspectRatioProps extends ViewProps {
  /** Width-to-height ratio (e.g., `16 / 9`, `1`, `4 / 3`). Defaults to `16 / 9`. */
  ratio?: number;
  /** Content rendered inside the aspect ratio container. */
  children?: ReactNode;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
}

export function AspectRatio({ ratio = 16 / 9, children, style, ...rest }: AspectRatioProps) {
  const safeRatio = ratio > 0 && Number.isFinite(ratio) ? ratio : 1;

  return (
    <View style={[{ width: '100%', aspectRatio: safeRatio, overflow: 'hidden' }, style]} {...rest}>
      {children}
    </View>
  );
}
