import React, { type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Card, type CardVariant } from '../Card';
import { IconBadge } from '../IconBadge';
import { Progress, type ProgressTone } from '../Progress';
import { Typography } from '../Typography';

export interface ChecklistStep {
  /** Unique identifier for the step. */
  id: string;
  /** Primary step label. */
  title: string;
  /** Optional helper description below the title. */
  description?: string;
  /** Marks the step as completed. */
  completed: boolean;
  /** Disables interaction for this step. */
  disabled?: boolean;
  /** Optional action hint rendered at the trailing edge of the row. */
  actionLabel?: string;
  /** Custom icon rendered inside the leading `IconBadge`. */
  icon?: ReactNode;
  /** Callback invoked when this step is pressed. */
  onPress?: () => void;
}

export interface ChecklistCardProps {
  /** Card heading title. */
  title: string;
  /** Optional supporting subtitle. */
  subtitle?: string;
  /** Ordered list of checklist steps. */
  steps: ChecklistStep[];
  /** Callback invoked when any step is pressed. */
  onStepPress?: (step: ChecklistStep, index: number) => void;
  /** Callback invoked when the dismiss button is pressed. */
  onDismiss?: () => void;
  /** Controls visibility of the dismiss button. Defaults to `Boolean(onDismiss)`. */
  dismissible?: boolean;
  /** Accessibility label for the dismiss button. Defaults to `'Descartar'`. */
  dismissLabel?: string;
  /** Formatter for the progress counter. Defaults to `(c, t) => \`${c}/${t}\``. */
  counterLabel?: (completed: number, total: number) => string;
  /** Underlying `Card` visual variant. Defaults to `'outlined'`. */
  variant?: CardVariant;
  /** Override for the `Progress` bar tone. Defaults to `'success'` when all steps are completed, else `'primary'`. */
  progressTone?: ProgressTone;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier prefix. */
  testID?: string;
}

export type OnboardingChecklistProps = ChecklistCardProps;

export function ChecklistCard({
  title,
  subtitle,
  steps,
  onStepPress,
  onDismiss,
  dismissible,
  dismissLabel = 'Descartar',
  counterLabel = (completed, total) => `${completed}/${total}`,
  variant = 'outlined',
  progressTone,
  style,
  testID,
}: ChecklistCardProps) {
  const { theme } = useTheme();

  const totalCount = steps.length;
  const completedCount = steps.filter((step) => step.completed).length;
  const allCompleted = totalCount > 0 && completedCount === totalCount;
  const resolvedTone: ProgressTone = progressTone ?? (allCompleted ? 'success' : 'primary');
  const showDismiss = dismissible ?? Boolean(onDismiss);
  const counterText = counterLabel(completedCount, totalCount);
  const minTarget = theme.metrics.minTouchTarget;

  return (
    <Card testID={testID} variant={variant} style={style}>
      <View style={{ gap: theme.spacing.md }}>
        <View style={styles.headerRow}>
          <View style={[styles.headerText, { gap: theme.spacing.xs }]}>
            <View style={styles.titleRow}>
              <Typography
                variant="h3"
                weight="bold"
                color="baseContent"
                accessibilityRole="header"
                style={styles.flex}
              >
                {title}
              </Typography>
              <View
                testID={testID ? `${testID}-counter` : undefined}
                style={[
                  styles.counterBadge,
                  {
                    backgroundColor: theme.colors.base100,
                    borderColor: theme.colors.base300,
                    borderRadius: theme.radii.pill,
                    paddingHorizontal: theme.spacing.sm,
                    paddingVertical: 2,
                  },
                ]}
              >
                <Typography variant="caption" weight="bold" color="baseContent">
                  {counterText}
                </Typography>
              </View>
            </View>

            {subtitle ? (
              <Typography variant="caption" color="baseContent">
                {subtitle}
              </Typography>
            ) : null}
          </View>

          {showDismiss ? (
            <Pressable
              testID={testID ? `${testID}-dismiss` : undefined}
              onPress={onDismiss}
              accessibilityRole="button"
              accessibilityLabel={dismissLabel}
              style={({ pressed }) => [
                styles.dismissButton,
                { minWidth: minTarget, minHeight: minTarget },
                pressed && styles.pressed,
              ]}
            >
              <Typography
                variant="label"
                weight="bold"
                color="baseContent"
                accessibilityElementsHidden
                importantForAccessibility="no"
              >
                ×
              </Typography>
            </Pressable>
          ) : null}
        </View>

        <Progress
          testID={testID ? `${testID}-progress` : undefined}
          value={completedCount}
          max={Math.max(totalCount, 1)}
          tone={resolvedTone}
          size="sm"
          accessibilityLabel={`${title}: ${counterText}`}
        />

        <View style={{ gap: theme.spacing.xs }}>
          {steps.map((step, index) => {
            const isDisabled = Boolean(step.disabled);
            return (
              <Pressable
                key={step.id}
                testID={testID ? `${testID}-step-${step.id}` : undefined}
                disabled={isDisabled}
                onPress={() => {
                  if (isDisabled) {
                    return;
                  }
                  step.onPress?.();
                  onStepPress?.(step, index);
                }}
                accessibilityRole="button"
                accessibilityLabel={
                  step.description ? `${step.title}. ${step.description}` : step.title
                }
                accessibilityState={{
                  checked: step.completed,
                  disabled: isDisabled,
                }}
                style={({ pressed }) => [
                  styles.stepRow,
                  {
                    minHeight: minTarget,
                    borderRadius: theme.radii.btn,
                    paddingHorizontal: theme.spacing.sm,
                    paddingVertical: theme.spacing.sm,
                    gap: theme.spacing.sm,
                    backgroundColor: pressed && !isDisabled ? theme.colors.base300 : 'transparent',
                  },
                  isDisabled && styles.disabled,
                ]}
              >
                <IconBadge
                  size="sm"
                  shape="circle"
                  variant={step.completed ? 'solid' : 'soft'}
                  tone={step.completed ? 'success' : 'neutral'}
                  icon={step.icon ?? (step.completed ? '✓' : String(index + 1))}
                />

                <View style={styles.stepContent}>
                  <Typography
                    variant="body"
                    weight={step.completed ? 'regular' : 'medium'}
                    color="baseContent"
                    style={step.completed ? styles.completedTitle : undefined}
                  >
                    {step.title}
                  </Typography>
                  {step.description ? (
                    <Typography variant="caption" color="baseContent">
                      {step.description}
                    </Typography>
                  ) : null}
                </View>

                {step.actionLabel ? (
                  <Typography variant="caption" weight="bold" color="primary">
                    {step.actionLabel}
                  </Typography>
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </View>
    </Card>
  );
}

export const OnboardingChecklist = ChecklistCard;

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  headerText: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  flex: {
    flex: 1,
  },
  counterBadge: {
    borderWidth: StyleSheet.hairlineWidth,
  },
  dismissButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -6,
    marginRight: -8,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepContent: {
    flex: 1,
    gap: 2,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    opacity: 0.75,
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.45,
  },
});
