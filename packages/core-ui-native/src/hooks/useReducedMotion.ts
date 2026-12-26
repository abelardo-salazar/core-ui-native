import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/**
 * Returns whether the user has enabled "Reduce Motion" in system accessibility settings.
 * Subscribes to runtime changes via `AccessibilityInfo`'s `reduceMotionChanged` event.
 */
export function useReducedMotion(): boolean {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    let mounted = true;

    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (mounted) {
          setReducedMotion(Boolean(enabled));
        }
      })
      .catch(() => {
        // Leave default false if the platform rejects the query.
      });

    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      if (mounted) {
        setReducedMotion(Boolean(enabled));
      }
    });

    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  return reducedMotion;
}
