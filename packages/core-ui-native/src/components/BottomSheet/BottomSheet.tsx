import React, { useEffect, useMemo, useRef, type ReactNode } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';

export interface BottomSheetProps {
  /** Controls visibility of the bottom sheet. */
  visible: boolean;
  /** Called when the sheet requests dismissal. */
  onClose: () => void;
  /** Optional header title. */
  title?: string;
  /** Optional header subtitle. */
  subtitle?: string;
  /** Allows closing via backdrop tap or hardware back button. Defaults to `true`. */
  dismissible?: boolean;
  /** Renders the decorative drag handle at the top. Defaults to `true`. */
  showHandle?: boolean;
  /** Renders an accessible close button in the header. Defaults to `false`. */
  showCloseButton?: boolean;
  /** Accessibility label and text for the close button. Defaults to `'Cerrar'`. */
  closeLabel?: string;
  /** Maximum height ratio relative to window height. Defaults to `0.85`. */
  maxHeightRatio?: number;
  /** Enables dragging down the handle/header to dismiss when `dismissible` is `true`. Defaults to `true`. */
  enableDragToDismiss?: boolean;
  /** Vertical drag distance (in pt) required to trigger dismissal. Defaults to `80`. */
  dragDismissThreshold?: number;
  /** Enables `KeyboardAvoidingView` inside the sheet. Defaults to `true`. */
  keyboardAvoiding?: boolean;
  /** Additional vertical offset passed to `KeyboardAvoidingView`. Defaults to `0`. */
  keyboardVerticalOffset?: number;
  /** Optional sticky footer content. */
  footer?: ReactNode;
  /** Sheet body content. */
  children?: ReactNode;
  /** Accessibility label for the modal surface. */
  accessibilityLabel?: string;
  /** Optional style for the sheet surface container. */
  contentStyle?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function BottomSheet({
  visible,
  onClose,
  title,
  subtitle,
  dismissible = true,
  showHandle = true,
  showCloseButton = false,
  closeLabel = 'Cerrar',
  maxHeightRatio = 0.85,
  enableDragToDismiss = true,
  dragDismissThreshold = 80,
  keyboardAvoiding = true,
  keyboardVerticalOffset = 0,
  footer,
  children,
  accessibilityLabel,
  contentStyle,
  testID,
}: BottomSheetProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  const safeRatio = Math.min(Math.max(maxHeightRatio, 0.25), 0.95);
  const maxHeight = Math.round(height * safeRatio);
  const hasHeader = Boolean(title || subtitle || showCloseButton);
  const canDrag = dismissible && enableDragToDismiss;
  const translateY = useRef(new Animated.Value(0)).current;
  const useNativeDriver = Platform.OS !== 'web';

  useEffect(() => {
    if (visible) {
      translateY.setValue(0);
    }
  }, [translateY, visible]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => canDrag,
        onMoveShouldSetPanResponder: (_, gestureState) =>
          canDrag && gestureState.dy > 4 && Math.abs(gestureState.dy) > Math.abs(gestureState.dx),
        onPanResponderMove: (_, gestureState) => {
          if (gestureState.dy > 0) {
            translateY.setValue(gestureState.dy);
          }
        },
        onPanResponderRelease: (_, gestureState) => {
          if (gestureState.dy >= dragDismissThreshold || gestureState.vy >= 1.1) {
            translateY.setValue(0);
            onClose();
            return;
          }
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver,
          }).start();
        },
        onPanResponderTerminate: () => {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver,
          }).start();
        },
      }),
    [canDrag, dragDismissThreshold, onClose, translateY, useNativeDriver],
  );

  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      statusBarTranslucent
      onRequestClose={dismissible ? onClose : undefined}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        enabled={keyboardAvoiding}
        keyboardVerticalOffset={keyboardVerticalOffset}
      >
        <Pressable
          testID={testID ? `${testID}-backdrop` : undefined}
          onPress={dismissible ? onClose : undefined}
          accessibilityRole="button"
          accessibilityLabel={closeLabel}
          accessibilityElementsHidden={!dismissible}
          importantForAccessibility={dismissible ? 'yes' : 'no'}
          style={[styles.backdrop, { backgroundColor: theme.colors.overlay }]}
        />

        <Animated.View
          testID={testID}
          accessibilityViewIsModal
          accessibilityLabel={accessibilityLabel ?? title}
          style={[
            styles.sheet,
            {
              backgroundColor: theme.colors.base100,
              borderTopLeftRadius: theme.radii.box,
              borderTopRightRadius: theme.radii.box,
              borderColor: theme.colors.base300,
              maxHeight,
              paddingBottom: footer ? 0 : Math.max(insets.bottom, theme.spacing.lg),
              transform: [{ translateY }],
            },
            contentStyle,
          ]}
        >
          <View {...(canDrag ? panResponder.panHandlers : undefined)}>
            {showHandle ? (
              <View
                style={[styles.handleContainer, { paddingTop: theme.spacing.sm }]}
                accessibilityElementsHidden
                importantForAccessibility="no"
              >
                <View style={[styles.handle, { backgroundColor: theme.colors.base300 }]} />
              </View>
            ) : null}

            {hasHeader ? (
              <View
                style={[
                  styles.header,
                  {
                    paddingHorizontal: theme.spacing.lg,
                    paddingTop: showHandle ? theme.spacing.sm : theme.spacing.lg,
                    paddingBottom: theme.spacing.md,
                    borderBottomColor: theme.colors.base300,
                    gap: theme.spacing.sm,
                  },
                ]}
              >
                <View style={styles.headerText}>
                  {title ? (
                    <Typography variant="h3" color="baseContent" accessibilityRole="header">
                      {title}
                    </Typography>
                  ) : null}
                  {subtitle ? (
                    <Typography variant="bodySm" color="baseContentMuted">
                      {subtitle}
                    </Typography>
                  ) : null}
                </View>

                {showCloseButton ? (
                  <Pressable
                    testID={testID ? `${testID}-close` : undefined}
                    onPress={onClose}
                    accessibilityRole="button"
                    accessibilityLabel={closeLabel}
                    style={({ pressed }) => [
                      styles.closeButton,
                      {
                        minWidth: theme.metrics.minTouchTarget,
                        minHeight: theme.metrics.minTouchTarget,
                        borderRadius: theme.radii.btn,
                        backgroundColor: pressed ? theme.colors.base200 : 'transparent',
                      },
                    ]}
                  >
                    <Typography variant="label" color="primary">
                      {closeLabel}
                    </Typography>
                  </Pressable>
                ) : null}
              </View>
            ) : null}
          </View>

          <ScrollView
            testID={testID ? `${testID}-scroll` : undefined}
            style={styles.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator
            contentContainerStyle={{
              paddingHorizontal: theme.spacing.lg,
              paddingTop: theme.spacing.md,
              paddingBottom: footer ? theme.spacing.xl : theme.spacing.lg,
            }}
          >
            {children}
          </ScrollView>

          {footer ? (
            <View
              testID={testID ? `${testID}-footer` : undefined}
              style={[
                styles.footer,
                {
                  backgroundColor: theme.colors.base100,
                  paddingHorizontal: theme.spacing.lg,
                  paddingTop: theme.spacing.md,
                  paddingBottom: Math.max(insets.bottom, theme.spacing.lg),
                  borderTopColor: theme.colors.base300,
                },
              ]}
            >
              {footer}
            </View>
          ) : null}
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    width: '100%',
    borderTopWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  handleContainer: {
    alignItems: 'center',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 9999,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  closeButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  scroll: {
    flexShrink: 1,
  },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    flexShrink: 0,
  },
});
