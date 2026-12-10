import React, { useEffect, useState } from 'react';
import {
  Image as RNImage,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';
import { Typography } from '../Typography';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';
export type AvatarTone = 'primary' | 'secondary' | 'accent' | 'neutral';

export interface AvatarProps {
  /** Optional image source. */
  source?: ImageSourcePropType;
  /** Full name used to compute fallback initials and accessibility label. */
  name?: string;
  /** Size preset. Defaults to `'md'`. */
  size?: AvatarSize;
  /** Optional presence status indicator. */
  status?: AvatarStatus;
  /** Color tone for initials fallback. Defaults to `'primary'`. */
  tone?: AvatarTone;
  /** Accessibility label override. */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

const SIZE_MAP: Record<AvatarSize, { dimension: number; fontSize: number }> = {
  xs: { dimension: 24, fontSize: 10 },
  sm: { dimension: 32, fontSize: 12 },
  md: { dimension: 40, fontSize: 14 },
  lg: { dimension: 56, fontSize: 20 },
  xl: { dimension: 72, fontSize: 26 },
};

function getInitials(name?: string): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0];
  const last = parts[parts.length - 1];
  if (!first) return '?';
  if (parts.length === 1 || !last) return first.slice(0, 2).toUpperCase();
  return `${first[0] ?? ''}${last[0] ?? ''}`.toUpperCase();
}

export function Avatar({
  source,
  name,
  size = 'md',
  status,
  tone = 'primary',
  accessibilityLabel,
  style,
  testID,
}: AvatarProps) {
  const { theme } = useTheme();
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [source]);

  const { dimension, fontSize } = SIZE_MAP[size];
  const bgKey = tone;
  const contentKey: keyof CoreUIColors = `${tone}Content`;

  const statusColors: Record<AvatarStatus, string> = {
    online: theme.colors.success,
    offline: theme.colors.base300,
    busy: theme.colors.error,
    away: theme.colors.warning,
  };

  const statusSize = Math.max(8, Math.round(dimension * 0.25));
  const showImage = Boolean(source) && !imageError;

  return (
    <View
      testID={testID}
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel ?? name ?? 'Avatar'}
      style={[
        styles.container,
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
          backgroundColor: theme.colors[bgKey],
        },
        style,
      ]}
    >
      {showImage ? (
        <RNImage
          source={source as ImageSourcePropType}
          onError={() => setImageError(true)}
          style={{
            width: dimension,
            height: dimension,
            borderRadius: dimension / 2,
          }}
          accessibilityElementsHidden
        />
      ) : (
        <Typography
          weight="bold"
          style={{
            fontSize,
            lineHeight: Math.round(fontSize * 1.2),
            color: theme.colors[contentKey],
          }}
        >
          {getInitials(name)}
        </Typography>
      )}

      {status ? (
        <View
          accessibilityElementsHidden
          style={[
            styles.statusDot,
            {
              width: statusSize,
              height: statusSize,
              borderRadius: statusSize / 2,
              backgroundColor: statusColors[status],
              borderColor: theme.colors.base100,
              borderWidth: 2,
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  statusDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
});
