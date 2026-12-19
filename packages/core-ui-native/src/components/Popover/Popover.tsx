import React, { useRef, useState, type ReactNode } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { BottomSheet } from '../BottomSheet';

export type PopoverPlacement = 'top' | 'bottom' | 'left' | 'right';

interface AnchorRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const DEFAULT_ANCHOR: AnchorRect = {
  x: 16,
  y: 80,
  width: 100,
  height: 44,
};

export interface PopoverProps {
  /** Trigger element that opens/closes the popover when pressed. */
  trigger: ReactNode;
  /** Popover body content. */
  children: ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state for uncontrolled mode. */
  defaultOpen?: boolean;
  /** Called when open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Preferred placement relative to the trigger. Defaults to `'bottom'`. */
  placement?: PopoverPlacement;
  /** Renders the content in a `BottomSheet` for longer mobile content. Defaults to `false`. */
  adaptive?: boolean;
  /** Optional title when `adaptive` mode uses `BottomSheet`. */
  title?: string;
  /** Maximum width of the popover surface in points. Defaults to `280`. */
  maxWidth?: number;
  /** Disables opening via trigger press. */
  disabled?: boolean;
  /** Accessibility label for the trigger button. */
  triggerAccessibilityLabel?: string;
  /** Optional style for the popover surface. */
  contentStyle?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function Popover({
  trigger,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  placement = 'bottom',
  adaptive = false,
  title,
  maxWidth = 280,
  disabled = false,
  triggerAccessibilityLabel,
  contentStyle,
  testID,
}: PopoverProps) {
  const { theme } = useTheme();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const anchorRef = useRef<View>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [anchor, setAnchor] = useState<AnchorRect>(DEFAULT_ANCHOR);

  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const setOpenState = (next: boolean) => {
    if (!isControlled) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  const handleToggle = () => {
    if (disabled) {
      return;
    }
    if (isOpen) {
      setOpenState(false);
      return;
    }

    const node = anchorRef.current;
    if (node && typeof node.measureInWindow === 'function') {
      node.measureInWindow((x, y, width, height) => {
        if (width > 0 || height > 0) {
          setAnchor({ x, y, width, height });
        } else {
          setAnchor(DEFAULT_ANCHOR);
        }
        setOpenState(true);
      });
    } else {
      setAnchor(DEFAULT_ANCHOR);
      setOpenState(true);
    }
  };

  const handleClose = () => {
    setOpenState(false);
  };

  const edgeMargin = 12;
  const gap = 8;
  const clampedMaxWidth = Math.min(maxWidth, Math.max(120, windowWidth - edgeMargin * 2));

  let top = anchor.y + anchor.height + gap;
  let left = anchor.x;

  if (placement === 'top') {
    top = Math.max(edgeMargin, anchor.y - gap - 100);
  } else if (placement === 'left') {
    top = anchor.y;
    left = Math.max(edgeMargin, anchor.x - clampedMaxWidth - gap);
  } else if (placement === 'right') {
    top = anchor.y;
    left = anchor.x + anchor.width + gap;
  }

  left = Math.max(edgeMargin, Math.min(left, windowWidth - clampedMaxWidth - edgeMargin));
  top = Math.max(edgeMargin, Math.min(top, windowHeight - edgeMargin - 60));

  return (
    <>
      <View ref={anchorRef} collapsable={false}>
        <Pressable
          testID={testID ? `${testID}-trigger` : undefined}
          disabled={disabled}
          onPress={handleToggle}
          accessibilityRole="button"
          accessibilityLabel={triggerAccessibilityLabel}
          accessibilityState={{ expanded: isOpen, disabled }}
          style={{
            minWidth: theme.metrics.minTouchTarget,
            minHeight: theme.metrics.minTouchTarget,
            justifyContent: 'center',
          }}
        >
          {trigger}
        </Pressable>
      </View>

      {adaptive ? (
        <BottomSheet
          visible={isOpen}
          onClose={handleClose}
          title={title}
          showCloseButton
          testID={testID ? `${testID}-sheet` : undefined}
        >
          {children}
        </BottomSheet>
      ) : (
        <Modal
          visible={isOpen}
          transparent
          animationType="fade"
          onRequestClose={handleClose}
          statusBarTranslucent
        >
          <View style={styles.overlay}>
            <Pressable
              testID={testID ? `${testID}-backdrop` : undefined}
              style={StyleSheet.absoluteFill}
              onPress={handleClose}
              accessibilityRole="button"
              accessibilityLabel="Cerrar popover"
            />
            <View
              testID={testID ? `${testID}-content` : undefined}
              style={[
                styles.surface,
                {
                  top,
                  left,
                  maxWidth: clampedMaxWidth,
                  backgroundColor: theme.colors.base100,
                  borderColor: theme.colors.base300,
                  borderRadius: theme.radii.md,
                  padding: theme.spacing.md,
                },
                contentStyle,
              ]}
            >
              {children}
            </View>
          </View>
        </Modal>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  surface: {
    position: 'absolute',
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOpacity: 0.14,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});
