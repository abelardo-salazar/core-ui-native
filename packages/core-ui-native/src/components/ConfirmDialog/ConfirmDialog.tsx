import React, { type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Button, type ButtonVariant } from '../Button';
import { Dialog, type DialogPresentation, type DialogTone } from '../Dialog';
import { Typography } from '../Typography';

export type ConfirmDialogTone = 'destructive' | 'warning' | 'primary';

export interface ConfirmDialogSecondaryAction {
  /** Visible label for the secondary action button. */
  label: string;
  /** Press handler for the secondary action. */
  onPress: () => void;
  /** Visual variant for the secondary action button. Defaults to `'ghost'`. */
  variant?: ButtonVariant;
  /** Disables this action independently of `isPending`. */
  disabled?: boolean;
  /** Optional test identifier. */
  testID?: string;
}

export interface ConfirmDialogProps {
  /** Controls visibility of the confirmation dialog. */
  visible: boolean;
  /** Called when the dialog is dismissed. Blocked while `isPending` is `true`. */
  onClose: () => void;
  /** Dialog title. */
  title: string;
  /** Optional body description. */
  description?: string;
  /** Semantic tone for the confirm action. Defaults to `'primary'`. */
  tone?: ConfirmDialogTone;
  /** Label for the confirm button. Defaults to `'Confirmar'`. */
  confirmLabel?: string;
  /** Label for the cancel button. Defaults to `'Cancelar'`. */
  cancelLabel?: string;
  /** Label shown on the confirm button while `isPending` is `true`. Defaults to `'Procesando...'`. */
  pendingLabel?: string;
  /** Disables all actions and blocks accidental dismissal while an async action is running. Defaults to `false`. */
  isPending?: boolean;
  /** Inline error message rendered with `accessibilityRole="alert"` and `accessibilityLiveRegion="assertive"`. */
  errorMessage?: string;
  /** Optional alternative action rendered alongside cancel/confirm. */
  secondaryAction?: ConfirmDialogSecondaryAction;
  /** Called when the user presses the confirm button. */
  onConfirm: () => void;
  /** Presentation mode: centered `'modal'` or adaptive `'bottom-sheet'`. */
  presentation?: DialogPresentation;
  /** Optional extra content rendered between description and error message. */
  children?: ReactNode;
  /** Optional test identifier. */
  testID?: string;
}

function mapTone(tone: ConfirmDialogTone): DialogTone {
  if (tone === 'destructive') return 'error';
  if (tone === 'warning') return 'warning';
  return 'default';
}

export function ConfirmDialog({
  visible,
  onClose,
  title,
  description,
  tone = 'primary',
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  pendingLabel = 'Procesando...',
  isPending = false,
  errorMessage,
  secondaryAction,
  onConfirm,
  presentation = 'modal',
  children,
  testID,
}: ConfirmDialogProps) {
  const { theme } = useTheme();

  const confirmVariant: ButtonVariant = tone === 'destructive' ? 'destructive' : 'primary';

  const footer = (
    <View style={[styles.actions, { gap: theme.spacing.sm }]}>
      <Button
        testID={testID ? `${testID}-cancel` : undefined}
        variant="outline"
        onPress={isPending ? undefined : onClose}
        disabled={isPending}
        style={styles.actionButton}
      >
        {cancelLabel}
      </Button>

      {secondaryAction ? (
        <Button
          testID={secondaryAction.testID ?? (testID ? `${testID}-secondary` : undefined)}
          variant={secondaryAction.variant ?? 'ghost'}
          onPress={isPending ? undefined : secondaryAction.onPress}
          disabled={isPending || secondaryAction.disabled}
          style={styles.actionButton}
        >
          {secondaryAction.label}
        </Button>
      ) : null}

      <Button
        testID={testID ? `${testID}-confirm` : undefined}
        variant={confirmVariant}
        onPress={isPending ? undefined : onConfirm}
        loading={isPending}
        disabled={isPending}
        style={[
          styles.actionButton,
          tone === 'warning'
            ? {
                backgroundColor: theme.colors.warning,
                borderColor: theme.colors.warning,
              }
            : undefined,
        ]}
      >
        {isPending ? pendingLabel : confirmLabel}
      </Button>
    </View>
  );

  return (
    <Dialog
      visible={visible}
      onClose={isPending ? () => {} : onClose}
      title={title}
      description={description}
      tone={mapTone(tone)}
      presentation={presentation}
      dismissible={!isPending}
      footer={footer}
      testID={testID}
    >
      {children}
      {errorMessage ? (
        <View
          testID={testID ? `${testID}-error` : undefined}
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
          style={[
            styles.errorBox,
            {
              borderRadius: theme.radii.md,
              borderColor: theme.colors.errorFocus,
              backgroundColor: theme.colors.base200,
              paddingHorizontal: theme.spacing.sm,
              paddingVertical: theme.spacing.xs,
            },
          ]}
        >
          <Typography variant="bodySm" color="baseContent">
            {errorMessage}
          </Typography>
        </View>
      ) : null}
    </Dialog>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
  },
  actionButton: {
    flexGrow: 1,
  },
  errorBox: {
    borderWidth: 1,
  },
});
