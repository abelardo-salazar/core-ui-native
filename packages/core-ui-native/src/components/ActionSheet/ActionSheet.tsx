import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { Typography } from '../Typography';

export interface ActionSheetOption {
  /** Unique option key. */
  key: string;
  /** Primary option label. */
  label: string;
  /** Optional supporting description. */
  description?: string;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Highlights the action as destructive using high-contrast error styling. */
  destructive?: boolean;
  /** Disables interaction for this option. */
  disabled?: boolean;
  /** Press handler executed when the option is selected. */
  onPress: () => void;
  /** Optional test identifier. */
  testID?: string;
}

export interface ActionSheetProps {
  /** Controls visibility of the action sheet. */
  visible: boolean;
  /** Called when the sheet is dismissed. */
  onClose: () => void;
  /** Optional sheet title. */
  title?: string;
  /** Optional descriptive message. */
  message?: string;
  /** List of selectable actions. */
  options: readonly ActionSheetOption[];
  /** Cancel button label. Defaults to `'Cancelar'`. */
  cancelLabel?: string;
  /** Renders the cancel button in the footer. Defaults to `true`. */
  showCancel?: boolean;
  /** Automatically calls `onClose` after an option is pressed. Defaults to `true`. */
  closeOnSelect?: boolean;
  /** Allows closing via backdrop tap or hardware back button. Defaults to `true`. */
  dismissible?: boolean;
  /** Test identifier. */
  testID?: string;
}

export function ActionSheet({
  visible,
  onClose,
  title,
  message,
  options,
  cancelLabel = 'Cancelar',
  showCancel = true,
  closeOnSelect = true,
  dismissible = true,
  testID,
}: ActionSheetProps) {
  const { theme } = useTheme();

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={title}
      subtitle={message}
      dismissible={dismissible}
      testID={testID}
      footer={
        showCancel ? (
          <Button
            testID={testID ? `${testID}-cancel` : undefined}
            variant="outline"
            fullWidth
            onPress={onClose}
          >
            {cancelLabel}
          </Button>
        ) : undefined
      }
    >
      <View style={[styles.list, { gap: theme.spacing.xs }]}>
        {options.map((option) => {
          const isDisabled = Boolean(option.disabled);
          return (
            <Pressable
              key={option.key}
              testID={option.testID}
              disabled={isDisabled}
              onPress={
                isDisabled
                  ? undefined
                  : () => {
                      option.onPress();
                      if (closeOnSelect) {
                        onClose();
                      }
                    }
              }
              accessibilityRole="button"
              accessibilityLabel={option.label}
              accessibilityState={{ disabled: isDisabled }}
              style={({ pressed }) => [
                styles.option,
                {
                  minHeight: Math.max(48, theme.metrics.minTouchTarget),
                  borderRadius: theme.radii.btn,
                  paddingHorizontal: theme.spacing.md,
                  paddingVertical: theme.spacing.sm,
                  gap: theme.spacing.md,
                  backgroundColor: pressed && !isDisabled ? theme.colors.base200 : 'transparent',
                },
                isDisabled && styles.disabled,
              ]}
            >
              {option.icon ? <View style={styles.iconSlot}>{option.icon}</View> : null}

              <View style={styles.textColumn}>
                <Typography
                  variant="body"
                  weight="medium"
                  color={option.destructive ? 'errorFocus' : 'baseContent'}
                >
                  {option.label}
                </Typography>
                {option.description ? (
                  <Typography variant="caption" color="baseContent" style={styles.description}>
                    {option.description}
                  </Typography>
                ) : null}
              </View>
            </Pressable>
          );
        })}
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  list: {
    width: '100%',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  iconSlot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  textColumn: {
    flex: 1,
    gap: 2,
  },
  description: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.45,
  },
});
