import React, { createContext, useContext, useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { Toggle, type ToggleProps, type ToggleSize, type ToggleVariant } from './Toggle';

export interface ToggleGroupSingleProps {
  /** Single-selection mode. */
  type: 'single';
  /** Controlled selected value. */
  value?: string;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: string;
  /** Callback invoked when selection changes. */
  onValueChange?: (value: string | undefined) => void;
  /** Allows deselecting the active item. Defaults to `true`. */
  allowDeselect?: boolean;
}

export interface ToggleGroupMultipleProps {
  /** Multiple-selection mode. */
  type: 'multiple';
  /** Controlled selected values. */
  value?: string[];
  /** Initial selected values for uncontrolled usage. */
  defaultValue?: string[];
  /** Callback invoked when selection changes. */
  onValueChange?: (value: string[]) => void;
}

export type ToggleGroupProps = (ToggleGroupSingleProps | ToggleGroupMultipleProps) & {
  /** Group layout orientation. Defaults to `'horizontal'`. */
  orientation?: 'horizontal' | 'vertical';
  /** Shared visual variant for child items. */
  variant?: ToggleVariant;
  /** Shared size preset for child items. */
  size?: ToggleSize;
  /** Disables all items in the group. */
  disabled?: boolean;
  /** ToggleGroupItem children. */
  children: React.ReactNode;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
};

interface ToggleGroupContextValue {
  isSelected: (itemValue: string) => boolean;
  toggleItem: (itemValue: string) => void;
  variant: ToggleVariant;
  size: ToggleSize;
  disabled: boolean;
}

const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null);

export function ToggleGroup(props: ToggleGroupProps) {
  const {
    orientation = 'horizontal',
    variant = 'outline',
    size = 'md',
    disabled = false,
    children,
    style,
    testID,
  } = props;
  const { theme } = useTheme();

  const [internalSingle, setInternalSingle] = useState<string | undefined>(
    props.type === 'single' ? props.defaultValue : undefined,
  );
  const [internalMultiple, setInternalMultiple] = useState<string[]>(
    props.type === 'multiple' ? (props.defaultValue ?? []) : [],
  );

  const isSelected = (itemValue: string): boolean => {
    if (props.type === 'single') {
      const current = props.value !== undefined ? props.value : internalSingle;
      return current === itemValue;
    }
    const current = props.value !== undefined ? props.value : internalMultiple;
    return current.includes(itemValue);
  };

  const toggleItem = (itemValue: string): void => {
    if (disabled) {
      return;
    }

    if (props.type === 'single') {
      const isControlled = props.value !== undefined;
      const current = isControlled ? props.value : internalSingle;
      const allowDeselect = props.allowDeselect ?? true;
      const next = current === itemValue ? (allowDeselect ? undefined : current) : itemValue;
      if (!isControlled) {
        setInternalSingle(next);
      }
      props.onValueChange?.(next);
      return;
    }

    const isControlled = props.value !== undefined;
    const current = isControlled ? props.value ?? [] : internalMultiple;
    const next = current.includes(itemValue)
      ? current.filter((v) => v !== itemValue)
      : [...current, itemValue];
    if (!isControlled) {
      setInternalMultiple(next);
    }
    props.onValueChange?.(next);
  };

  return (
    <ToggleGroupContext.Provider value={{ isSelected, toggleItem, variant, size, disabled }}>
      <View
        testID={testID}
        style={[
          styles.group,
          orientation === 'horizontal' ? styles.horizontal : styles.vertical,
          { gap: theme.spacing.sm },
          style,
        ]}
      >
        {children}
      </View>
    </ToggleGroupContext.Provider>
  );
}

export interface ToggleGroupItemProps
  extends Omit<ToggleProps, 'pressed' | 'defaultPressed' | 'onPressedChange'> {
  /** Unique value identifying this item within the ToggleGroup. */
  value: string;
}

export function ToggleGroupItem({
  value,
  variant,
  size,
  disabled,
  ...rest
}: ToggleGroupItemProps) {
  const ctx = useContext(ToggleGroupContext);

  if (!ctx) {
    throw new Error('ToggleGroupItem must be used within a ToggleGroup.');
  }

  return (
    <Toggle
      pressed={ctx.isSelected(value)}
      onPressedChange={() => ctx.toggleItem(value)}
      variant={variant ?? ctx.variant}
      size={size ?? ctx.size}
      disabled={disabled ?? ctx.disabled}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  group: {
    flexWrap: 'wrap',
  },
  horizontal: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vertical: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
});
