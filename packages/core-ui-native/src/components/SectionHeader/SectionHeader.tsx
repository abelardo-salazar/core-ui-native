import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Button } from '../Button';
import { Typography } from '../Typography';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export type SectionHeaderActionLayout = 'inline' | 'stacked';

export interface SectionHeaderAction {
  /** Optional unique key for the action button. */
  key?: string;
  /** Accessible label describing the action (e.g. `'Editar'`, `'Eliminar'`). */
  label: string;
  /** Icon rendered inside the compact action button. */
  icon: ReactNode;
  /** Callback invoked when the action button is pressed. */
  onPress: () => void;
  /** Semantic tone for the icon button background/border accent. Defaults to `'default'`. */
  tone?: 'default' | 'primary' | 'error';
  /** Disables interaction for this action. */
  disabled?: boolean;
  /** Optional test identifier. */
  testID?: string;
}

export interface SectionHeaderProps {
  /** Section heading text. */
  title: string;
  /** Optional subtitle below the title. */
  subtitle?: string;
  /** Optional action button label. */
  actionLabel?: string;
  /** Callback invoked when the action button is pressed. */
  onActionPress?: () => void;
  /** Placement for the primary action button. `'stacked'` renders a full-width CTA below the header. Defaults to `'inline'`. */
  actionLayout?: SectionHeaderActionLayout;
  /** Optional compact icon actions (e.g. edit/delete) aligned to the trailing edge. */
  actions?: readonly SectionHeaderAction[];
  /** Optional custom trailing element. */
  trailing?: ReactNode;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onActionPress,
  actionLayout = 'inline',
  actions,
  trailing,
  style,
  testID,
}: SectionHeaderProps) {
  const { theme } = useTheme();
  const actionHitSlop = getMinTouchHitSlop(64, 24, theme.metrics.minTouchTarget);
  const hasPrimaryAction = Boolean(actionLabel && onActionPress);
  const isStackedAction = hasPrimaryAction && actionLayout === 'stacked';

  return (
    <View testID={testID} style={[styles.wrapper, { gap: theme.spacing.sm }, style]}>
      <View style={[styles.container, { gap: theme.spacing.md }]}>
        <View style={styles.textGroup}>
          <Typography variant="h4" accessibilityRole="header">
            {title}
          </Typography>
          {subtitle ? (
            <Typography variant="bodySm" color="baseContentMuted">
              {subtitle}
            </Typography>
          ) : null}
        </View>

        {trailing}

        {actions && actions.length > 0 ? (
          <View style={[styles.actionsRow, { gap: theme.spacing.xs }]}>
            {actions.map((action, index) => {
              const isDisabled = Boolean(action.disabled);
              const borderColor =
                action.tone === 'error'
                  ? theme.colors.errorFocus
                  : action.tone === 'primary'
                    ? theme.colors.primary
                    : theme.colors.base300;
              return (
                <Pressable
                  key={action.key ?? `${action.label}-${index}`}
                  testID={action.testID}
                  disabled={isDisabled}
                  onPress={isDisabled ? undefined : action.onPress}
                  accessibilityRole="button"
                  accessibilityLabel={action.label}
                  accessibilityState={{ disabled: isDisabled }}
                  style={({ pressed }) => [
                    styles.iconAction,
                    {
                      minWidth: theme.metrics.minTouchTarget,
                      minHeight: theme.metrics.minTouchTarget,
                      borderRadius: theme.radii.btn,
                      borderColor,
                      backgroundColor:
                        pressed && !isDisabled ? theme.colors.base200 : 'transparent',
                    },
                    isDisabled && styles.disabled,
                  ]}
                >
                  {action.icon}
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {hasPrimaryAction && !isStackedAction ? (
          <Pressable
            onPress={onActionPress}
            hitSlop={actionHitSlop}
            accessibilityRole="button"
            accessibilityLabel={actionLabel}
            style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
          >
            <Typography variant="label" color="primary">
              {actionLabel}
            </Typography>
          </Pressable>
        ) : null}
      </View>

      {isStackedAction ? (
        <Button
          testID={testID ? `${testID}-action` : undefined}
          variant="outline"
          fullWidth
          onPress={onActionPress}
        >
          {actionLabel}
        </Button>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textGroup: {
    flex: 1,
    gap: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconAction: {
    borderWidth: StyleSheet.hairlineWidth,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.5,
  },
});
