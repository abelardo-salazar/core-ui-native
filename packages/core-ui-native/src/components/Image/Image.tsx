import React, { useEffect, useState, type ReactNode } from 'react';
import {
  Image as RNImage,
  StyleSheet,
  View,
  type ImageErrorEventData,
  type ImageLoadEventData,
  type ImageSourcePropType,
  type ImageStyle,
  type NativeSyntheticEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import type { CoreUIRadii } from '../../tokens/theme';
import { Typography } from '../Typography';

export type ImageContentFit = 'cover' | 'contain' | 'stretch' | 'center';

export interface ImageProps {
  /** Image source (URI object or static require). */
  source?: ImageSourcePropType;
  /** Accessible description of the image. */
  alt?: string;
  /** Optional aspect ratio (width / height). */
  ratio?: number;
  /** Border radius token. Defaults to `'md'`. */
  radius?: keyof CoreUIRadii;
  /** Resize mode. Defaults to `'cover'`. */
  contentFit?: ImageContentFit;
  /** Custom fallback rendered when `source` is missing or fails to load. */
  fallback?: ReactNode;
  /** Shows a subtle placeholder background while loading. Defaults to `true`. */
  showSkeleton?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional image element style. */
  imageStyle?: StyleProp<ImageStyle>;
  /** Callback invoked when the image finishes loading. */
  onLoad?: (event: NativeSyntheticEvent<ImageLoadEventData>) => void;
  /** Callback invoked when the image fails to load. */
  onError?: (event: NativeSyntheticEvent<ImageErrorEventData>) => void;
  /** Accessibility label override. Defaults to `alt`. */
  accessibilityLabel?: string;
  /** Test identifier. */
  testID?: string;
}

export function Image({
  source,
  alt,
  ratio,
  radius = 'md',
  contentFit = 'cover',
  fallback,
  showSkeleton = true,
  style,
  imageStyle,
  onLoad,
  onError,
  accessibilityLabel,
  testID,
}: ImageProps) {
  const { theme } = useTheme();
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(Boolean(source));

  useEffect(() => {
    setHasError(false);
    setIsLoading(Boolean(source));
  }, [source]);

  const borderRadius = theme.radii[radius];
  const safeRatio = ratio !== undefined && ratio > 0 && Number.isFinite(ratio) ? ratio : undefined;
  const showFallback = !source || hasError;

  return (
    <View
      testID={testID ? `${testID}-container` : undefined}
      style={[
        styles.container,
        {
          borderRadius,
          backgroundColor: showSkeleton || showFallback ? theme.colors.base300 : 'transparent',
          aspectRatio: safeRatio,
        },
        style,
      ]}
    >
      {showFallback ? (
        <View
          accessibilityRole="image"
          accessibilityLabel={accessibilityLabel ?? alt ?? 'Imagen no disponible'}
          style={styles.fallback}
        >
          {fallback ?? (
            <Typography variant="caption" color="baseContent" align="center">
              {alt ?? 'Sin imagen'}
            </Typography>
          )}
        </View>
      ) : (
        <RNImage
          testID={testID}
          source={source}
          resizeMode={contentFit}
          accessibilityRole="image"
          accessibilityLabel={accessibilityLabel ?? alt}
          onLoad={(event) => {
            setIsLoading(false);
            onLoad?.(event);
          }}
          onError={(event) => {
            setIsLoading(false);
            setHasError(true);
            onError?.(event);
          }}
          style={[
            styles.image,
            { borderRadius, opacity: isLoading && showSkeleton ? 0.85 : 1 },
            imageStyle,
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
});
