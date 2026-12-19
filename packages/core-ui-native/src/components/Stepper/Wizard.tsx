import React, { useState, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Button } from '../Button';
import { Stepper, type StepStatus, type StepperOrientation } from './Stepper';

export interface WizardStep {
  /** Unique step key. */
  key: string;
  /** Short step title. */
  title: string;
  /** Optional subtitle. */
  subtitle?: string;
  /** Step body content. */
  content: ReactNode;
  /** Optional explicit status override. */
  status?: StepStatus;
  /** Disables advancing when `false`. Defaults to `true`. */
  canAdvance?: boolean;
}

export interface WizardProps {
  /** Ordered list of wizard steps. */
  steps: readonly WizardStep[];
  /** Controlled active step index (0-based). */
  activeStep?: number;
  /** Initial step index for uncontrolled mode. Defaults to `0`. */
  defaultActiveStep?: number;
  /** Called when the active step changes. */
  onStepChange?: (index: number) => void;
  /** Called when the user presses the finish button on the last step. */
  onFinish?: () => void;
  /** Stepper orientation. Defaults to `'horizontal'`. */
  orientation?: StepperOrientation;
  /** Allows tapping steps directly in the header. Defaults to `false`. */
  allowStepClick?: boolean;
  /** Label for the back button. Defaults to `'Anterior'`. */
  backLabel?: string;
  /** Label for the next button. Defaults to `'Siguiente'`. */
  nextLabel?: string;
  /** Label for the finish button on the last step. Defaults to `'Finalizar'`. */
  finishLabel?: string;
  /** Shows loading state on the primary action button. */
  loading?: boolean;
  /** Optional outer container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function Wizard({
  steps,
  activeStep,
  defaultActiveStep = 0,
  onStepChange,
  onFinish,
  orientation = 'horizontal',
  allowStepClick = false,
  backLabel = 'Anterior',
  nextLabel = 'Siguiente',
  finishLabel = 'Finalizar',
  loading = false,
  style,
  testID,
}: WizardProps) {
  const { theme } = useTheme();
  const [internalStep, setInternalStep] = useState(defaultActiveStep);

  const isControlled = activeStep !== undefined;
  const maxIndex = Math.max(0, steps.length - 1);
  const currentIndex = Math.min(Math.max(isControlled ? activeStep : internalStep, 0), maxIndex);
  const currentStep = steps[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === maxIndex;
  const canAdvance = currentStep?.canAdvance !== false;

  const goTo = (index: number) => {
    const clamped = Math.min(Math.max(index, 0), maxIndex);
    if (!isControlled) {
      setInternalStep(clamped);
    }
    onStepChange?.(clamped);
  };

  const handleBack = () => {
    if (!isFirst) {
      goTo(currentIndex - 1);
    }
  };

  const handlePrimary = () => {
    if (!canAdvance || loading) {
      return;
    }
    if (isLast) {
      onFinish?.();
    } else {
      goTo(currentIndex + 1);
    }
  };

  return (
    <View testID={testID} style={[styles.container, { gap: theme.spacing.lg }, style]}>
      <Stepper
        testID={testID ? `${testID}-stepper` : undefined}
        steps={steps.map(({ key, title, subtitle, status }) => ({
          key,
          title,
          subtitle,
          status,
        }))}
        activeStep={currentIndex}
        orientation={orientation}
        onStepPress={allowStepClick ? goTo : undefined}
      />

      <View
        testID={testID ? `${testID}-content` : undefined}
        style={styles.content}
      >
        {currentStep?.content}
      </View>

      <View style={[styles.footer, { gap: theme.spacing.sm }]}>
        {!isFirst ? (
          <Button
            testID={testID ? `${testID}-back` : undefined}
            variant="outline"
            onPress={handleBack}
            disabled={loading}
            style={styles.footerButton}
          >
            {backLabel}
          </Button>
        ) : (
          <View style={styles.footerButton} />
        )}

        <Button
          testID={testID ? `${testID}-${isLast ? 'finish' : 'next'}` : undefined}
          variant="primary"
          onPress={handlePrimary}
          disabled={!canAdvance}
          loading={loading}
          style={styles.footerButton}
        >
          {isLast ? finishLabel : nextLabel}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  content: {
    width: '100%',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  footerButton: {
    flex: 1,
  },
});
