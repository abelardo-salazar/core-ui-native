import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export type StepStatus = 'completed' | 'active' | 'upcoming' | 'error';
export type StepperOrientation = 'horizontal' | 'vertical';

export interface StepItem {
  /** Unique step key. */
  key: string;
  /** Short step title. */
  title: string;
  /** Optional subtitle or helper description. */
  subtitle?: string;
  /** Optional explicit status override. Derived from `activeStep` if omitted. */
  status?: StepStatus;
}

export interface StepperProps {
  /** Ordered list of steps. */
  steps: readonly StepItem[];
  /** Zero-based index of the current active step. */
  activeStep: number;
  /** Layout direction. Defaults to `'horizontal'`. */
  orientation?: StepperOrientation;
  /** Optional callback when a step is pressed. */
  onStepPress?: (index: number) => void;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

function resolveStatus(step: StepItem, index: number, activeStep: number): StepStatus {
  if (step.status) {
    return step.status;
  }
  if (index < activeStep) {
    return 'completed';
  }
  if (index === activeStep) {
    return 'active';
  }
  return 'upcoming';
}

export function Stepper({
  steps,
  activeStep,
  orientation = 'horizontal',
  onStepPress,
  style,
  testID,
}: StepperProps) {
  const { theme } = useTheme();
  const isHorizontal = orientation === 'horizontal';

  return (
    <View
      testID={testID}
      accessibilityRole="list"
      style={[
        isHorizontal ? styles.horizontalContainer : styles.verticalContainer,
        style,
      ]}
    >
      {steps.map((step, index) => {
        const status = resolveStatus(step, index, activeStep);
        const isLast = index === steps.length - 1;

        let circleBg = theme.colors.base200;
        let circleBorder = theme.colors.base300;
        let textColor: 'successContent' | 'errorFocusContent' | 'primaryContent' | 'baseContent' =
          'baseContent';
        let glyph = String(index + 1);

        if (status === 'completed') {
          circleBg = theme.colors.success;
          circleBorder = theme.colors.success;
          textColor = 'successContent';
          glyph = '✓';
        } else if (status === 'error') {
          circleBg = theme.colors.errorFocus;
          circleBorder = theme.colors.errorFocus;
          textColor = 'errorFocusContent';
          glyph = '!';
        } else if (status === 'active') {
          circleBg = theme.colors.primary;
          circleBorder = theme.colors.primary;
          textColor = 'primaryContent';
        }

        const connectorColor =
          status === 'completed' ? theme.colors.success : theme.colors.base300;

        const stepBody = (
          <View
            style={[
              isHorizontal ? styles.horizontalStep : styles.verticalStep,
              { gap: theme.spacing.xs },
            ]}
          >
            <View
              testID={testID ? `${testID}-indicator-${index}` : undefined}
              style={[
                styles.circle,
                {
                  backgroundColor: circleBg,
                  borderColor: circleBorder,
                  borderRadius: theme.radii.pill,
                },
              ]}
            >
              <Typography variant="caption" weight="bold" color={textColor}>
                {glyph}
              </Typography>
            </View>

            <View style={isHorizontal ? styles.horizontalLabels : styles.verticalLabels}>
              <Typography
                variant="caption"
                weight={status === 'active' ? 'bold' : 'medium'}
                color={status === 'error' ? 'errorFocus' : 'baseContent'}
                numberOfLines={isHorizontal ? 1 : undefined}
                align={isHorizontal ? 'center' : 'left'}
              >
                {step.title}
              </Typography>
              {step.subtitle ? (
                <Typography
                  variant="caption"
                  color="baseContentMuted"
                  numberOfLines={isHorizontal ? 1 : undefined}
                  align={isHorizontal ? 'center' : 'left'}
                >
                  {step.subtitle}
                </Typography>
              ) : null}
            </View>
          </View>
        );

        return (
          <View
            key={step.key}
            style={isHorizontal ? styles.horizontalItemWrapper : styles.verticalItemWrapper}
          >
            {onStepPress ? (
              <Pressable
                testID={testID ? `${testID}-step-${index}` : undefined}
                onPress={() => onStepPress(index)}
                accessibilityRole="button"
                accessibilityLabel={`Paso ${index + 1}: ${step.title}`}
                accessibilityState={{ selected: status === 'active' }}
                style={{
                  minHeight: theme.metrics.minTouchTarget,
                  justifyContent: 'center',
                  flex: isHorizontal ? 1 : undefined,
                }}
              >
                {stepBody}
              </Pressable>
            ) : (
              <View
                testID={testID ? `${testID}-step-${index}` : undefined}
                accessibilityLabel={`Paso ${index + 1}: ${step.title}`}
                style={{
                  minHeight: theme.metrics.minTouchTarget,
                  justifyContent: 'center',
                  flex: isHorizontal ? 1 : undefined,
                }}
              >
                {stepBody}
              </View>
            )}

            {!isLast ? (
              <View
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
                style={
                  isHorizontal
                    ? [styles.horizontalConnector, { backgroundColor: connectorColor }]
                    : [styles.verticalConnector, { backgroundColor: connectorColor }]
                }
              />
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  horizontalContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '100%',
  },
  verticalContainer: {
    flexDirection: 'column',
    width: '100%',
  },
  horizontalItemWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  verticalItemWrapper: {
    width: '100%',
  },
  horizontalStep: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  verticalStep: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  horizontalLabels: {
    alignItems: 'center',
  },
  verticalLabels: {
    flex: 1,
  },
  circle: {
    width: 28,
    height: 28,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  horizontalConnector: {
    height: 2,
    width: 12,
    marginBottom: 18,
  },
  verticalConnector: {
    width: 2,
    height: 16,
    marginLeft: 13,
  },
});
