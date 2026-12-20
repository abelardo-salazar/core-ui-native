import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';

import { Button, type ButtonSize, type ButtonVariant } from '../Button';
import { Typography } from '../Typography';

export interface CopyButtonProps {
  /** Text value passed to `onCopy`. */
  value: string;
  /** Consumer-provided copy handler (e.g. `Clipboard.setStringAsync`). */
  onCopy?: (value: string) => void | Promise<void>;
  /** Default button label. Defaults to `'Copiar'`. */
  label?: string;
  /** Transient confirmation label shown after copying. Defaults to `'Copiado'`. */
  copiedLabel?: string;
  /** Duration in milliseconds for the transient copied state. Defaults to `2000`. */
  copiedDurationMs?: number;
  /** Button visual variant. Defaults to `'outline'`. */
  variant?: ButtonVariant;
  /** Button size preset. Defaults to `'sm'`. */
  size?: ButtonSize;
  /** Disables interaction. Defaults to `false`. */
  disabled?: boolean;
  /** Optional leading icon in default state. */
  icon?: ReactNode;
  /** Optional leading icon in copied state; defaults to a check mark. */
  copiedIcon?: ReactNode;
  /** Accessible label override. */
  accessibilityLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function CopyButton({
  value,
  onCopy,
  label = 'Copiar',
  copiedLabel = 'Copiado',
  copiedDurationMs = 2000,
  variant = 'outline',
  size = 'sm',
  disabled = false,
  icon,
  copiedIcon,
  accessibilityLabel,
  style,
  testID,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handlePress = async () => {
    if (disabled) {
      return;
    }
    await onCopy?.(value);
    setCopied(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, copiedDurationMs);
  };

  const resolvedLeftIcon = copied
    ? (copiedIcon ?? (
        <Typography variant="bodySm" weight="bold" color="success">
          ✓
        </Typography>
      ))
    : icon;

  return (
    <Button
      testID={testID}
      variant={variant}
      size={size}
      disabled={disabled}
      leftIcon={resolvedLeftIcon}
      onPress={handlePress}
      accessibilityLabel={accessibilityLabel ?? (copied ? copiedLabel : label)}
      accessibilityLiveRegion="polite"
      style={style}
    >
      {copied ? copiedLabel : label}
    </Button>
  );
}
