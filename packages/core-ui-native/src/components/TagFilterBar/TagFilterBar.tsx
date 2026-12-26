import React, { useMemo } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import { ScrollRow } from '../ScrollRow';
import { TagChip, type TagOption } from '../TagChip';

export interface TagFilterBarProps {
  /** Available tags rendered as horizontal chips. */
  tags: readonly TagOption[];
  /** Selection mode. Defaults to `'single'`. */
  mode?: 'single' | 'multiple';
  /** Controlled selected tag id (single) or ids (multiple). */
  value?: string | readonly string[] | null;
  /** Called with the next selection value. */
  onChange?: (next: string | string[] | null) => void;
  /** Renders an optional "Todas" reset chip at the beginning. Defaults to `true`. */
  showAllOption?: boolean;
  /** Label for the reset chip. Defaults to `'Todas'`. */
  allLabel?: string;
  /** Optional style for the outer `ScrollRow`. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

function toSelectedSet(value: TagFilterBarProps['value']): Set<string> {
  if (value === undefined || value === null) return new Set();
  if (typeof value === 'string') return value ? new Set([value]) : new Set();
  return new Set(value);
}

export function TagFilterBar({
  tags,
  mode = 'single',
  value,
  onChange,
  showAllOption = true,
  allLabel = 'Todas',
  style,
  testID,
}: TagFilterBarProps) {
  const selectedSet = useMemo(() => toSelectedSet(value), [value]);
  const isAllSelected = selectedSet.size === 0;

  const handleAllPress = () => {
    if (!onChange) return;
    onChange(mode === 'multiple' ? [] : null);
  };

  const handleTagPress = (id: string) => {
    if (!onChange) return;
    if (mode === 'single') {
      onChange(selectedSet.has(id) ? null : id);
      return;
    }

    const next = new Set(selectedSet);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    onChange(Array.from(next));
  };

  return (
    <ScrollRow testID={testID} gap="sm" style={style}>
      {showAllOption ? (
        <TagChip
          testID={testID ? `${testID}-all` : undefined}
          label={allLabel}
          selected={isAllSelected}
          onPress={handleAllPress}
        />
      ) : null}
      {tags.map((tag) => (
        <TagChip
          key={tag.id}
          testID={testID ? `${testID}-tag-${tag.id}` : undefined}
          label={tag.label}
          color={tag.color}
          disabled={tag.disabled}
          selected={selectedSet.has(tag.id)}
          onPress={() => handleTagPress(tag.id)}
        />
      ))}
    </ScrollRow>
  );
}
