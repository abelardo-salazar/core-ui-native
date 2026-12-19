import React, { type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';
import { Popover, type PopoverPlacement } from './Popover';

export interface TooltipProps {
  /** Text displayed inside the tooltip bubble. */
  content: string;
  /** Trigger element that opens/closes the tooltip when pressed. */
  children: ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Called when open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Preferred placement relative to the trigger. Defaults to `'top'`. */
  placement?: PopoverPlacement;
  /** Maximum width of the tooltip bubble. Defaults to `220`. */
  maxWidth?: number;
  /** Disables opening via trigger press. */
  disabled?: boolean;
  /** Optional style for the tooltip bubble. */
  contentStyle?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function Tooltip({
  content,
  children,
  open,
  onOpenChange,
  placement = 'top',
  maxWidth = 220,
  disabled = false,
  contentStyle,
  testID,
}: TooltipProps) {
  const { theme } = useTheme();

  return (
    <Popover
      testID={testID}
      trigger={children}
      open={open}
      onOpenChange={onOpenChange}
      placement={placement}
      maxWidth={maxWidth}
      disabled={disabled}
      contentStyle={[
        {
          backgroundColor: theme.colors.neutral,
          borderColor: theme.colors.neutral,
          borderRadius: theme.radii.btn,
          paddingVertical: theme.spacing.xs,
          paddingHorizontal: theme.spacing.sm,
        },
        contentStyle,
      ]}
    >
      <Typography variant="caption" color="neutralContent">
        {content}
      </Typography>
    </Popover>
  );
}
