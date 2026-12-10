import React, { type ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Button, type ButtonVariant } from '../Button';
import { Typography } from '../Typography';

export type DialogTone = 'default' | 'info' | 'warning' | 'error';

export interface DialogAction {
  /** Action button label. */
  label: string;
  /** Press handler. */
  onPress: () => void;
  /** Button visual variant. */
  variant?: ButtonVariant;
  /** Shows loading spinner and disables interaction. */
  loading?: boolean;
  /** Disables interaction. */
  disabled?: boolean;
  /** Optional test identifier. */
  testID?: string;
}

export interface DialogProps {
  /** Controls visibility of the dialog. */
  visible: boolean;
  /** Called when the dialog is dismissed. */
  onClose: () => void;
  /** Dialog title. */
  title: string;
  /** Optional body description. */
  description?: string;
  /** Semantic tone accent. Defaults to `'default'`. */
  tone?: DialogTone;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Primary confirmation action. */
  primaryAction?: DialogAction;
  /** Secondary cancellation action. */
  secondaryAction?: DialogAction;
  /** Allows closing via backdrop tap or hardware back button. Defaults to `true`. */
  dismissible?: boolean;
  /** Optional custom content below description. */
  children?: ReactNode;
  /** Test identifier. */
  testID?: string;
}

export function Dialog({
  visible,
  onClose,
  title,
  description,
  tone = 'default',
  icon,
  primaryAction,
  secondaryAction,
  dismissible = true,
  children,
  testID,
}: DialogProps) {
  const { theme } = useTheme();

  const accentColor =
    tone === 'info'
      ? theme.colors.info
      : tone === 'warning'
        ? theme.colors.warning
        : tone === 'error'
          ? theme.colors.errorFocus
          : theme.colors.primary;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      statusBarTranslucent
      onRequestClose={dismissible ? onClose : undefined}
    >
      <View style={[styles.overlay, { padding: theme.spacing.lg }]}>
        <Pressable
          testID={testID ? `${testID}-backdrop` : undefined}
          onPress={dismissible ? onClose : undefined}
          accessibilityElementsHidden={!dismissible}
          importantForAccessibility={dismissible ? 'yes' : 'no'}
          style={styles.backdrop}
        />

        <View
          testID={testID}
          accessibilityViewIsModal
          accessibilityLabel={title}
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.base100,
              borderRadius: theme.radii.box,
              borderColor: theme.colors.base300,
            },
          ]}
        >
          {tone !== 'default' ? (
            <View style={[styles.toneBar, { backgroundColor: accentColor }]} />
          ) : null}

          <View style={[styles.body, { padding: theme.spacing.lg, gap: theme.spacing.md }]}>
            <View style={[styles.headerRow, { gap: theme.spacing.sm }]}>
              {icon ? <View style={styles.iconSlot}>{icon}</View> : null}
              <Typography
                variant="h3"
                color="baseContent"
                accessibilityRole="header"
                style={styles.title}
              >
                {title}
              </Typography>
            </View>

            {description ? (
              <Typography variant="bodySm" color="baseContent" style={styles.description}>
                {description}
              </Typography>
            ) : null}

            {children}

            {primaryAction || secondaryAction ? (
              <View style={[styles.actions, { gap: theme.spacing.sm }]}>
                {secondaryAction ? (
                  <Button
                    testID={secondaryAction.testID}
                    variant={secondaryAction.variant ?? 'outline'}
                    onPress={secondaryAction.onPress}
                    loading={secondaryAction.loading}
                    disabled={secondaryAction.disabled}
                    style={styles.actionButton}
                  >
                    {secondaryAction.label}
                  </Button>
                ) : null}

                {primaryAction ? (
                  <Button
                    testID={primaryAction.testID}
                    variant={
                      primaryAction.variant ?? (tone === 'error' ? 'destructive' : 'primary')
                    }
                    onPress={primaryAction.onPress}
                    loading={primaryAction.loading}
                    disabled={primaryAction.disabled}
                    style={styles.actionButton}
                  >
                    {primaryAction.label}
                  </Button>
                ) : null}
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  card: {
    width: '100%',
    maxWidth: 400,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  toneBar: {
    height: 4,
    width: '100%',
  },
  body: {
    width: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    flex: 1,
  },
  description: {
    opacity: 0.85,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
  },
  actionButton: {
    flexGrow: 1,
  },
});
