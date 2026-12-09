import type { Insets } from 'react-native';

/**
 * Computes symmetric hitSlop insets so compact visual controls
 * still satisfy the minimum 44x44 pt WCAG 2.2 AA touch target.
 */
export function getMinTouchHitSlop(
  width: number,
  height: number,
  minSize = 44,
): Insets | undefined {
  const horizontal = Math.max(0, Math.ceil((minSize - width) / 2));
  const vertical = Math.max(0, Math.ceil((minSize - height) / 2));

  if (horizontal === 0 && vertical === 0) {
    return undefined;
  }

  return {
    top: vertical,
    bottom: vertical,
    left: horizontal,
    right: horizontal,
  };
}
