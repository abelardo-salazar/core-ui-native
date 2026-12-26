import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Chip } from '../Chip';

export interface TagOption {
  /** Unique tag identifier. */
  id: string;
  /** Visible tag label. */
  label: string;
  /** Optional color hex/string rendered as a leading dot indicator. */
  color?: string;
  /** Disables interaction for this tag. */
  disabled?: boolean;
}

export interface TagChipProps {
  /** Visible tag label. */
  label: string;
  /** Optional color string for the leading dot indicator. */
  color?: string;
  /** Selected/active state. */
  selected?: boolean;
  /** Alias for `selected`. */
  active?: boolean;
  /** Disables press and remove interactions. */
  disabled?: boolean;
  /** Press handler for interactive tag chips. */
  onPress?: () => void;
  /** Optional remove handler; renders an accessible close button when provided. */
  onRemove?: () => void;
  /** Accessible label prefix for the remove button. Defaults to `'Eliminar'`. */
  removeLabel?: string;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

export function TagChip({
  label,
  color,
  selected,
  active,
  disabled = false,
  onPress,
  onRemove,
  removeLabel = 'Eliminar',
  style,
  testID,
}: TagChipProps) {
  const isSelected = selected ?? active ?? false;

  return (
    <Chip
      testID={testID}
      label={label}
      variant={isSelected ? 'primary' : 'outline'}
      selected={isSelected}
      disabled={disabled}
      leftIcon={color ? <View style={[styles.dot, { backgroundColor: color }]} /> : undefined}
      onPress={onPress}
      onDismiss={onRemove}
      dismissLabel={removeLabel}
      style={style}
    />
  );
}

const styles = StyleSheet.create({
  dot: {
    width: 8,
    height: 8,
    borderRadius: 9999,
  },
});
