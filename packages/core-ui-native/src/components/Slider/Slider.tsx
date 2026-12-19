import React, { useMemo, useRef, useState } from 'react';
import {
  PanResponder,
  StyleSheet,
  View,
  type AccessibilityActionEvent,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export type SliderTone =
  'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';

export interface SliderProps {
  /** Current slider value. */
  value: number;
  /** Called whenever the value changes via drag, tap, or accessibility action. */
  onValueChange: (value: number) => void;
  /** Minimum value. Defaults to `0`. */
  min?: number;
  /** Maximum value. Defaults to `100`. */
  max?: number;
  /** Step increment. Defaults to `1`. */
  step?: number;
  /** Disables interaction and dims the slider. Defaults to `false`. */
  disabled?: boolean;
  /** Semantic color tone for the active track and thumb. Defaults to `'primary'`. */
  tone?: SliderTone;
  /** Optional label displayed above the track. */
  label?: string;
  /** Displays the formatted value next to the label. Defaults to `false`. */
  showValue?: boolean;
  /** Custom formatter for the displayed value and `accessibilityValue.text`. */
  valueFormatter?: (value: number) => string;
  /** Accessibility label override. */
  accessibilityLabel?: string;
  /** Optional outer container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

const THUMB_SIZE = 24;
const TRACK_HEIGHT = 6;

function clampAndStep(raw: number, min: number, max: number, step: number): number {
  const safeMax = max >= min ? max : min;
  const clamped = Math.min(Math.max(raw, min), safeMax);
  if (step <= 0 || safeMax === min) {
    return clamped;
  }
  const stepped = Math.round((clamped - min) / step) * step + min;
  const finalValue = Math.min(Math.max(stepped, min), safeMax);
  const decimals = (step.toString().split('.')[1] ?? '').length;
  return Number(finalValue.toFixed(decimals));
}

export function Slider({
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  tone = 'primary',
  label,
  showValue = false,
  valueFormatter,
  accessibilityLabel,
  style,
  testID,
}: SliderProps) {
  const { theme } = useTheme();
  const [trackWidth, setTrackWidth] = useState(0);

  const clampedValue = clampAndStep(value, min, max, step);
  const range = max - min;
  const ratio = range > 0 ? (clampedValue - min) / range : 0;
  const formattedValue = valueFormatter ? valueFormatter(clampedValue) : String(clampedValue);

  const latestRef = useRef({ min, max, step, disabled, trackWidth, onValueChange });
  latestRef.current = { min, max, step, disabled, trackWidth, onValueChange };
  const grantXRef = useRef(0);

  const updateFromX = (x: number) => {
    const {
      min: curMin,
      max: curMax,
      step: curStep,
      disabled: curDisabled,
      trackWidth: curWidth,
      onValueChange: curOnChange,
    } = latestRef.current;

    if (curDisabled || curWidth <= 0) {
      return;
    }
    const nextRatio = Math.min(Math.max(x / curWidth, 0), 1);
    const raw = curMin + nextRatio * (curMax - curMin);
    curOnChange(clampAndStep(raw, curMin, curMax, curStep));
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => !latestRef.current.disabled,
        onMoveShouldSetPanResponder: () => !latestRef.current.disabled,
        onPanResponderGrant: (event) => {
          const startX = event.nativeEvent.locationX;
          grantXRef.current = startX;
          updateFromX(startX);
        },
        onPanResponderMove: (_event, gestureState) => {
          updateFromX(grantXRef.current + gestureState.dx);
        },
      }),
    [],
  );

  const handleLayout = (event: LayoutChangeEvent) => {
    const nextWidth = Math.round(event.nativeEvent.layout.width);
    if (nextWidth > 0 && nextWidth !== trackWidth) {
      setTrackWidth(nextWidth);
    }
  };

  const handleAccessibilityAction = (event: AccessibilityActionEvent) => {
    if (disabled) {
      return;
    }
    const actionName = event.nativeEvent.actionName;
    if (actionName === 'increment') {
      onValueChange(clampAndStep(clampedValue + step, min, max, step));
    } else if (actionName === 'decrement') {
      onValueChange(clampAndStep(clampedValue - step, min, max, step));
    }
  };

  const activeColor = theme.colors[tone];
  const thumbLeft = trackWidth > 0 ? ratio * (trackWidth - THUMB_SIZE) : undefined;

  return (
    <View style={[styles.container, disabled && styles.disabled, style]}>
      {label || showValue ? (
        <View style={styles.headerRow}>
          {label ? (
            <Typography variant="label" color="baseContent">
              {label}
            </Typography>
          ) : (
            <View />
          )}
          {showValue ? (
            <Typography variant="label" color="baseContentMuted" tabularNums>
              {formattedValue}
            </Typography>
          ) : null}
        </View>
      ) : null}

      <View
        testID={testID}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={accessibilityLabel ?? label ?? 'Control deslizante'}
        accessibilityState={{ disabled }}
        accessibilityValue={{
          min,
          max,
          now: clampedValue,
          text: formattedValue,
        }}
        accessibilityActions={
          disabled
            ? undefined
            : [
                { name: 'increment', label: 'Aumentar' },
                { name: 'decrement', label: 'Disminuir' },
              ]
        }
        onAccessibilityAction={handleAccessibilityAction}
        onLayout={handleLayout}
        style={[
          styles.touchArea,
          {
            minHeight: theme.metrics.minTouchTarget,
          },
        ]}
        {...panResponder.panHandlers}
      >
        <View
          style={[
            styles.track,
            {
              backgroundColor: theme.colors.base300,
              borderRadius: theme.radii.pill,
            },
          ]}
        >
          <View
            testID={testID ? `${testID}-fill` : undefined}
            style={[
              styles.fill,
              {
                width: `${Math.round(ratio * 100)}%`,
                backgroundColor: activeColor,
                borderRadius: theme.radii.pill,
              },
            ]}
          />
        </View>

        <View
          testID={testID ? `${testID}-thumb` : undefined}
          style={[
            styles.thumb,
            {
              backgroundColor: theme.colors.base100,
              borderColor: activeColor,
              left: thumbLeft !== undefined ? thumbLeft : `${Math.round(ratio * 100)}%`,
              marginLeft: thumbLeft !== undefined ? 0 : -THUMB_SIZE / 2,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  touchArea: {
    width: '100%',
    justifyContent: 'center',
    position: 'relative',
  },
  track: {
    width: '100%',
    height: TRACK_HEIGHT,
    overflow: 'hidden',
  },
  fill: {
    height: TRACK_HEIGHT,
  },
  thumb: {
    position: 'absolute',
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    borderWidth: 3,
    top: '50%',
    marginTop: -THUMB_SIZE / 2,
  },
  disabled: {
    opacity: 0.5,
  },
});
