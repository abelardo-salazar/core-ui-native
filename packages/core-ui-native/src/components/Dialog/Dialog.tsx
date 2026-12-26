import React, { type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/useTheme';
import { Button, type ButtonVariant } from '../Button';
import { Typography } from '../Typography';

export type DialogTone = 'default' | 'info' | 'warning' | 'error';
export type DialogPresentation = 'modal' | 'bottom-sheet';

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
  /** Presentation mode: centered `'modal'` or adaptive `'bottom-sheet'`. Defaults to `'modal'`. */
  presentation?: DialogPresentation;
  /** Renders the drag handle when `presentation` is `'bottom-sheet'`. Defaults to `true`. */
  showHandle?: boolean;
  /** Enables `KeyboardAvoidingView` to prevent keyboard obstruction. Defaults to `true`. */
  keyboardAvoiding?: boolean;
  /** Additional vertical offset passed to `KeyboardAvoidingView`. Defaults to `0`. */
  keyboardVerticalOffset?: number;
  /** Maximum height ratio relative to window height when presented as a bottom sheet. Defaults to `0.85`. */
  maxHeightRatio?: number;
  /** Optional sticky footer content overriding default action buttons. */
  footer?: ReactNode;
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
  presentation = 'modal',
  showHandle = true,
  keyboardAvoiding = true,
  keyboardVerticalOffset = 0,
  maxHeightRatio = 0.85,
  footer,
  icon,
  primaryAction,
  secondaryAction,
  dismissible = true,
  children,
  testID,
}: DialogProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  const isBottomSheet = presentation === 'bottom-sheet';
  const safeRatio = Math.min(Math.max(maxHeightRatio, 0.25), 0.95);
  const maxHeight = Math.round(height * safeRatio);

  const accentColor =
    tone === 'info'
      ? theme.colors.info
      : tone === 'warning'
        ? theme.colors.warning
        : tone === 'error'
          ? theme.colors.errorFocus
          : theme.colors.primary;

  const actionsContent =
    footer ??
    (primaryAction || secondaryAction ? (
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
            variant={primaryAction.variant ?? (tone === 'error' ? 'destructive' : 'primary')}
            onPress={primaryAction.onPress}
            loading={primaryAction.loading}
            disabled={primaryAction.disabled}
            style={styles.actionButton}
          >
            {primaryAction.label}
          </Button>
        ) : null}
      </View>
    ) : null);

  if (isBottomSheet) {
    return (
      <Modal
        transparent
        visible={visible}
        animationType="slide"
        statusBarTranslucent
        onRequestClose={dismissible ? onClose : undefined}
      >
        <KeyboardAvoidingView
          style={styles.sheetOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          enabled={keyboardAvoiding}
          keyboardVerticalOffset={keyboardVerticalOffset}
        >
          <Pressable
            testID={testID ? `${testID}-backdrop` : undefined}
            onPress={dismissible ? onClose : undefined}
            accessibilityElementsHidden={!dismissible}
            importantForAccessibility={dismissible ? 'yes' : 'no'}
            style={[styles.backdrop, { backgroundColor: theme.colors.overlay }]}
          />

          <View
            testID={testID}
            accessibilityViewIsModal
            accessibilityLabel={title}
            style={[
              styles.sheet,
              {
                backgroundColor: theme.colors.base100,
                borderTopLeftRadius: theme.radii.box,
                borderTopRightRadius: theme.radii.box,
                borderColor: theme.colors.base300,
                maxHeight,
                paddingBottom: actionsContent ? 0 : Math.max(insets.bottom, theme.spacing.lg),
              },
            ]}
          >
            {tone !== 'default' ? (
              <View style={[styles.toneBar, { backgroundColor: accentColor }]} />
            ) : null}

            {showHandle ? (
              <View
                style={[styles.handleContainer, { paddingTop: theme.spacing.sm }]}
                accessibilityElementsHidden
                importantForAccessibility="no"
              >
                <View style={[styles.handle, { backgroundColor: theme.colors.base300 }]} />
              </View>
            ) : null}

            <View
              style={[
                styles.headerRow,
                styles.sheetHeader,
                {
                  paddingHorizontal: theme.spacing.lg,
                  paddingTop: showHandle ? theme.spacing.sm : theme.spacing.lg,
                  paddingBottom: theme.spacing.md,
                  borderBottomColor: theme.colors.base300,
                  gap: theme.spacing.sm,
                },
              ]}
            >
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

            <ScrollView
              testID={testID ? `${testID}-scroll` : undefined}
              style={styles.sheetScroll}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator
              contentContainerStyle={{
                paddingHorizontal: theme.spacing.lg,
                paddingTop: theme.spacing.md,
                paddingBottom: actionsContent ? theme.spacing.xl : theme.spacing.lg,
                gap: theme.spacing.md,
              }}
            >
              {description ? (
                <Typography variant="bodySm" color="baseContentMuted">
                  {description}
                </Typography>
              ) : null}

              {children}
            </ScrollView>

            {actionsContent ? (
              <View
                testID={testID ? `${testID}-footer` : undefined}
                style={[
                  styles.sheetFooter,
                  {
                    backgroundColor: theme.colors.base100,
                    paddingHorizontal: theme.spacing.lg,
                    paddingTop: theme.spacing.md,
                    paddingBottom: Math.max(insets.bottom, theme.spacing.lg),
                    borderTopColor: theme.colors.base300,
                  },
                ]}
              >
                {actionsContent}
              </View>
            ) : null}
          </View>
        </KeyboardAvoidingView>
      </Modal>
    );
  }

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      statusBarTranslucent
      onRequestClose={dismissible ? onClose : undefined}
    >
      <KeyboardAvoidingView
        style={[styles.overlay, { padding: theme.spacing.lg }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        enabled={keyboardAvoiding}
        keyboardVerticalOffset={keyboardVerticalOffset}
      >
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
              maxHeight,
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

            <ScrollView
              testID={testID ? `${testID}-scroll` : undefined}
              style={styles.modalScroll}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator
              contentContainerStyle={{ gap: theme.spacing.md, paddingBottom: theme.spacing.xs }}
            >
              {description ? (
                <Typography variant="bodySm" color="baseContentMuted">
                  {description}
                </Typography>
              ) : null}

              {children}
            </ScrollView>

            {actionsContent}
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sheetOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  sheet: {
    width: '100%',
    borderTopWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  toneBar: {
    height: 4,
    width: '100%',
  },
  handleContainer: {
    alignItems: 'center',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 9999,
  },
  sheetHeader: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexShrink: 0,
  },
  sheetScroll: {
    flexShrink: 1,
  },
  modalScroll: {
    flexShrink: 1,
  },
  sheetFooter: {
    borderTopWidth: StyleSheet.hairlineWidth,
    flexShrink: 0,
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
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
  },
  actionButton: {
    flexGrow: 1,
  },
});
