import React, { useEffect, useState, type RefObject } from 'react';
import { Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Button } from '../Button';
import { Card } from '../Card';
import { Typography } from '../Typography';

export type SpotlightPlacement = 'auto' | 'top' | 'bottom';

export interface SpotlightTargetRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SpotlightStep {
  /** Unique identifier for the step. */
  id: string;
  /** Step heading rendered inside the coachmark card. */
  title: string;
  /** Step explanation body text. */
  description: string;
  /** Optional ref to the target native view to measure via `measureInWindow`. */
  targetRef?: RefObject<View | null>;
  /** Explicit target bounds in window coordinates (skips `measureInWindow`). */
  targetRect?: SpotlightTargetRect;
  /** Preferred card placement relative to the spotlight cutout. Defaults to `'auto'`. */
  placement?: SpotlightPlacement;
  /** Padding around the measured target bounds in points. Defaults to `8`. */
  padding?: number;
  /** Optional override for the next/finish button label. */
  nextLabel?: string;
  /** Optional override for the previous button label. */
  prevLabel?: string;
  /** Optional override for the skip button label. */
  skipLabel?: string;
}

export interface SpotlightTourLabels {
  previous?: string;
  next?: string;
  finish?: string;
  skip?: string;
  stepCounter?: (current: number, total: number) => string;
}

export interface SpotlightTourProps {
  /** Controls tour modal visibility. */
  visible: boolean;
  /** Ordered list of tour steps. */
  steps: SpotlightStep[];
  /** Controlled active step index. */
  stepIndex?: number;
  /** Initial active step index for uncontrolled usage. Defaults to `0`. */
  defaultStepIndex?: number;
  /** Called whenever the active step changes. */
  onStepChange?: (index: number, step: SpotlightStep) => void;
  /** Called when the user skips the tour. */
  onSkip?: (index: number, step: SpotlightStep) => void;
  /** Called when the user finishes the last step. */
  onFinish?: () => void;
  /** Called when the tour closes (skip, finish, back press, or backdrop dismiss). */
  onClose?: () => void;
  /** Localizable UI labels. */
  labels?: SpotlightTourLabels;
  /** Dark mask opacity in `[0, 1]`. Defaults to `0.65`. */
  backdropOpacity?: number;
  /** Closes the tour when tapping outside the card. Defaults to `false`. */
  dismissOnBackdropPress?: boolean;
  /** Test identifier prefix. */
  testID?: string;
}

export type CoachmarkProps = SpotlightTourProps;

export function SpotlightTour({
  visible,
  steps,
  stepIndex,
  defaultStepIndex = 0,
  onStepChange,
  onSkip,
  onFinish,
  onClose,
  labels,
  backdropOpacity = 0.65,
  dismissOnBackdropPress = false,
  testID,
}: SpotlightTourProps) {
  const { theme } = useTheme();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const [internalIndex, setInternalIndex] = useState(defaultStepIndex);
  const [measuredRect, setMeasuredRect] = useState<SpotlightTargetRect | null>(null);

  const isControlled = stepIndex !== undefined;
  const rawIndex = isControlled ? stepIndex : internalIndex;
  const safeIndex = steps.length > 0 ? Math.min(Math.max(0, rawIndex), steps.length - 1) : 0;
  const currentStep = steps[safeIndex];

  useEffect(() => {
    if (!visible || !currentStep) {
      setMeasuredRect(null);
      return;
    }

    if (currentStep.targetRect) {
      setMeasuredRect(currentStep.targetRect);
      return;
    }

    const node = currentStep.targetRef?.current;
    if (node && typeof node.measureInWindow === 'function') {
      let active = true;
      node.measureInWindow((x, y, width, height) => {
        if (!active) {
          return;
        }
        if (width > 0 || height > 0) {
          setMeasuredRect({ x, y, width, height });
        } else {
          setMeasuredRect(null);
        }
      });
      return () => {
        active = false;
      };
    }

    setMeasuredRect(null);
    return undefined;
  }, [currentStep, visible]);

  if (!visible || steps.length === 0 || !currentStep) {
    return null;
  }

  const isFirst = safeIndex === 0;
  const isLast = safeIndex === steps.length - 1;
  const maskColor = `rgba(0, 0, 0, ${Math.min(Math.max(backdropOpacity, 0), 1)})`;
  const horizontalMargin = theme.spacing.lg;
  const minTarget = theme.metrics.minTouchTarget;

  const prevLabel = currentStep.prevLabel ?? labels?.previous ?? 'Anterior';
  const nextLabel =
    currentStep.nextLabel ??
    (isLast ? (labels?.finish ?? 'Finalizar') : (labels?.next ?? 'Siguiente'));
  const skipLabel = currentStep.skipLabel ?? labels?.skip ?? 'Omitir';
  const counterText = labels?.stepCounter
    ? labels.stepCounter(safeIndex + 1, steps.length)
    : `${safeIndex + 1} de ${steps.length}`;

  const goToStep = (nextIdx: number) => {
    if (!isControlled) {
      setInternalIndex(nextIdx);
    }
    const targetStep = steps[nextIdx];
    if (targetStep) {
      onStepChange?.(nextIdx, targetStep);
    }
  };

  const handlePrevious = () => {
    if (!isFirst) {
      goToStep(safeIndex - 1);
    }
  };

  const handleNext = () => {
    if (isLast) {
      onFinish?.();
      onClose?.();
      return;
    }
    goToStep(safeIndex + 1);
  };

  const handleSkip = () => {
    onSkip?.(safeIndex, currentStep);
    onClose?.();
  };

  const handleBackdropPress = () => {
    if (dismissOnBackdropPress) {
      handleSkip();
    }
  };

  const pad = currentStep.padding ?? 8;
  const cutout = measuredRect
    ? {
        top: Math.max(0, measuredRect.y - pad),
        left: Math.max(0, measuredRect.x - pad),
        width: Math.min(windowWidth, measuredRect.width + pad * 2),
        height: Math.min(windowHeight, measuredRect.height + pad * 2),
      }
    : null;

  const resolvedPlacement: 'top' | 'bottom' =
    currentStep.placement && currentStep.placement !== 'auto'
      ? currentStep.placement
      : cutout && cutout.top > windowHeight / 2
        ? 'top'
        : 'bottom';

  const cardWidth = Math.min(windowWidth - horizontalMargin * 2, 360);
  const cardLeft = Math.round((windowWidth - cardWidth) / 2);

  const cardPositionStyle = cutout
    ? resolvedPlacement === 'top'
      ? {
          position: 'absolute' as const,
          left: cardLeft,
          width: cardWidth,
          bottom: Math.max(16, windowHeight - cutout.top + 12),
        }
      : {
          position: 'absolute' as const,
          left: cardLeft,
          width: cardWidth,
          top: Math.min(
            Math.max(16, cutout.top + cutout.height + 12),
            Math.max(16, windowHeight - 220),
          ),
        }
    : {
        width: cardWidth,
        alignSelf: 'center' as const,
      };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleSkip}
      testID={testID}
    >
      <View style={styles.root}>
        {cutout ? (
          <>
            <Pressable
              accessibilityElementsHidden
              importantForAccessibility="no"
              onPress={handleBackdropPress}
              style={[
                styles.maskPart,
                {
                  top: 0,
                  left: 0,
                  right: 0,
                  height: cutout.top,
                  backgroundColor: maskColor,
                },
              ]}
            />
            <Pressable
              accessibilityElementsHidden
              importantForAccessibility="no"
              onPress={handleBackdropPress}
              style={[
                styles.maskPart,
                {
                  top: cutout.top,
                  left: 0,
                  width: cutout.left,
                  height: cutout.height,
                  backgroundColor: maskColor,
                },
              ]}
            />
            <Pressable
              accessibilityElementsHidden
              importantForAccessibility="no"
              onPress={handleBackdropPress}
              style={[
                styles.maskPart,
                {
                  top: cutout.top,
                  left: cutout.left + cutout.width,
                  right: 0,
                  height: cutout.height,
                  backgroundColor: maskColor,
                },
              ]}
            />
            <Pressable
              accessibilityElementsHidden
              importantForAccessibility="no"
              onPress={handleBackdropPress}
              style={[
                styles.maskPart,
                {
                  top: cutout.top + cutout.height,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: maskColor,
                },
              ]}
            />
            <View
              pointerEvents="none"
              testID={testID ? `${testID}-spotlight` : undefined}
              style={[
                styles.spotlightRing,
                {
                  top: cutout.top,
                  left: cutout.left,
                  width: cutout.width,
                  height: cutout.height,
                  borderRadius: theme.radii.btn,
                  borderColor: theme.colors.primary,
                },
              ]}
            />
          </>
        ) : (
          <Pressable
            accessibilityElementsHidden
            importantForAccessibility="no"
            onPress={handleBackdropPress}
            style={[StyleSheet.absoluteFill, { backgroundColor: maskColor }]}
          />
        )}

        <View pointerEvents="box-none" style={[styles.cardLayer, !cutout && styles.centeredLayer]}>
          <Card
            testID={testID ? `${testID}-card` : undefined}
            variant="elevated"
            accessibilityLabel={`${currentStep.title}. ${counterText}`}
            style={cardPositionStyle}
          >
            <View style={{ gap: theme.spacing.md }}>
              <View style={styles.topRow}>
                <Typography
                  testID={testID ? `${testID}-counter` : undefined}
                  variant="caption"
                  weight="medium"
                  color="baseContent"
                >
                  {counterText}
                </Typography>

                <Pressable
                  testID={testID ? `${testID}-skip` : undefined}
                  onPress={handleSkip}
                  accessibilityRole="button"
                  accessibilityLabel={skipLabel}
                  style={({ pressed }) => [
                    styles.skipButton,
                    { minWidth: minTarget, minHeight: minTarget },
                    pressed && styles.pressed,
                  ]}
                >
                  <Typography variant="label" weight="medium" color="baseContent">
                    {skipLabel}
                  </Typography>
                </Pressable>
              </View>

              <View style={{ gap: theme.spacing.xs }}>
                <Typography
                  variant="h3"
                  weight="bold"
                  color="baseContent"
                  accessibilityRole="header"
                >
                  {currentStep.title}
                </Typography>
                <Typography variant="body" color="baseContent">
                  {currentStep.description}
                </Typography>
              </View>

              <View style={[styles.footerRow, { gap: theme.spacing.sm }]}>
                <Button
                  testID={testID ? `${testID}-prev` : undefined}
                  variant="outline"
                  size="sm"
                  disabled={isFirst}
                  onPress={handlePrevious}
                >
                  {prevLabel}
                </Button>

                <Button
                  testID={testID ? `${testID}-next` : undefined}
                  variant="primary"
                  size="sm"
                  onPress={handleNext}
                >
                  {nextLabel}
                </Button>
              </View>
            </View>
          </Card>
        </View>
      </View>
    </Modal>
  );
}

export const Coachmark = SpotlightTour;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  maskPart: {
    position: 'absolute',
  },
  spotlightRing: {
    position: 'absolute',
    borderWidth: 2,
  },
  cardLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  centeredLayer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: -8,
  },
  skipButton: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  pressed: {
    opacity: 0.7,
  },
});
