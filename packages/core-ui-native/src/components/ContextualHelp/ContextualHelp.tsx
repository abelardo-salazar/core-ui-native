import React, { useState, type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { BottomSheet } from '../BottomSheet';
import { Popover, type PopoverPlacement } from '../Popover';
import { Typography } from '../Typography';

export interface ContextualHelpProps {
  /** Optional heading displayed inside the popover or sheet header. */
  title?: string;
  /** Main explanatory body copy. */
  description: string;
  /** Optional tip callout rendered below the description. */
  tip?: string;
  /** Label prefix for the optional tip block. Defaults to `'Consejo'`. */
  tipLabel?: string;
  /** Presentation mode for the help surface. Defaults to `'popover'`. */
  mode?: 'popover' | 'sheet';
  /** Preferred popover placement relative to the `?` button. Defaults to `'bottom'`. */
  placement?: PopoverPlacement;
  /** Maximum width of the popover surface in points. Defaults to `280`. */
  maxWidth?: number;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state for uncontrolled usage. Defaults to `false`. */
  defaultOpen?: boolean;
  /** Called whenever open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Disables opening the help surface. */
  disabled?: boolean;
  /** Custom icon inside the `44×44` trigger button. Defaults to `?`. */
  icon?: ReactNode;
  /** Close button label when `mode` is `'sheet'`. Defaults to `'Cerrar'`. */
  closeLabel?: string;
  /** Accessibility label for the `?` trigger button. */
  accessibilityLabel?: string;
  /** Accessibility hint for the `?` trigger button. */
  accessibilityHint?: string;
  /** Optional container style for the trigger button. */
  style?: StyleProp<ViewStyle>;
  /** Optional style for the help content container. */
  contentStyle?: StyleProp<ViewStyle>;
  /** Test identifier prefix. */
  testID?: string;
}

export function ContextualHelp({
  title,
  description,
  tip,
  tipLabel = 'Consejo',
  mode = 'popover',
  placement = 'bottom',
  maxWidth = 280,
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  icon,
  closeLabel = 'Cerrar',
  accessibilityLabel,
  accessibilityHint,
  style,
  contentStyle,
  testID,
}: ContextualHelpProps) {
  const { theme } = useTheme();
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const setOpenState = (next: boolean) => {
    if (!isControlled) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  const resolvedLabel = accessibilityLabel ?? (title ? `Ayuda: ${title}` : 'Ayuda contextual');
  const minTarget = theme.metrics.minTouchTarget;

  const helpIcon = (
    <View
      style={[
        styles.triggerCircle,
        {
          borderColor: theme.colors.base300,
          backgroundColor: theme.colors.base200,
          borderRadius: theme.radii.pill,
        },
      ]}
    >
      {icon ?? (
        <Typography
          variant="label"
          weight="bold"
          color="baseContent"
          accessibilityElementsHidden
          importantForAccessibility="no"
        >
          ?
        </Typography>
      )}
    </View>
  );

  const bodyContent = (
    <View
      testID={testID ? `${testID}-content` : undefined}
      style={[{ gap: theme.spacing.sm }, contentStyle]}
    >
      {mode === 'popover' && title ? (
        <Typography variant="label" weight="bold" color="baseContent" accessibilityRole="header">
          {title}
        </Typography>
      ) : null}

      <Typography variant="body" color="baseContent">
        {description}
      </Typography>

      {tip ? (
        <View
          testID={testID ? `${testID}-tip` : undefined}
          style={[
            styles.tipBox,
            {
              backgroundColor: theme.colors.base200,
              borderLeftColor: theme.colors.info,
              borderRadius: theme.radii.sm,
              padding: theme.spacing.sm,
              gap: theme.spacing.xs,
            },
          ]}
        >
          <Typography variant="caption" weight="bold" color="baseContent">
            {tipLabel}
          </Typography>
          <Typography variant="caption" color="baseContent">
            {tip}
          </Typography>
        </View>
      ) : null}
    </View>
  );

  if (mode === 'sheet') {
    return (
      <>
        <Pressable
          testID={testID ? `${testID}-trigger` : undefined}
          disabled={disabled}
          onPress={() => {
            if (!disabled) {
              setOpenState(true);
            }
          }}
          accessibilityRole="button"
          accessibilityLabel={resolvedLabel}
          accessibilityHint={accessibilityHint}
          accessibilityState={{ expanded: isOpen, disabled: Boolean(disabled) }}
          style={({ pressed }) => [
            styles.triggerButton,
            { minWidth: minTarget, minHeight: minTarget },
            pressed && !disabled && styles.pressed,
            disabled && styles.disabled,
            style,
          ]}
        >
          {helpIcon}
        </Pressable>

        <BottomSheet
          visible={isOpen}
          onClose={() => setOpenState(false)}
          title={title}
          showCloseButton
          closeLabel={closeLabel}
          accessibilityLabel={resolvedLabel}
          testID={testID ? `${testID}-sheet` : undefined}
        >
          {bodyContent}
        </BottomSheet>
      </>
    );
  }

  return (
    <Popover
      testID={testID}
      open={isOpen}
      onOpenChange={setOpenState}
      placement={placement}
      maxWidth={maxWidth}
      disabled={disabled}
      triggerAccessibilityLabel={resolvedLabel}
      trigger={
        <View
          testID={testID ? `${testID}-trigger` : undefined}
          accessibilityState={{ expanded: isOpen, disabled: Boolean(disabled) }}
          style={[
            styles.triggerButton,
            { minWidth: minTarget, minHeight: minTarget },
            disabled && styles.disabled,
            style,
          ]}
        >
          {helpIcon}
        </View>
      }
    >
      {bodyContent}
    </Popover>
  );
}

const styles = StyleSheet.create({
  triggerButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  triggerCircle: {
    width: 28,
    height: 28,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipBox: {
    borderLeftWidth: 3,
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.45,
  },
});
