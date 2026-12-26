import React, { useMemo, useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useCollapsibleSelection } from '../../hooks/useCollapsibleSelection';
import { useThemedStyles } from '../../theme/useThemedStyles';
import { Button } from '../Button';
import { SearchBar } from '../SearchBar';
import { TagChip, type TagOption } from '../TagChip';
import { Typography } from '../Typography';

export interface TagSelectorProps {
  /** Available tags. */
  tags: readonly TagOption[];
  /** Currently selected tag IDs. */
  selectedIds: readonly string[];
  /** Called with the updated list of selected tag IDs. */
  onChange: (nextSelectedIds: string[]) => void;
  /** Selection mode. Defaults to `'multiple'`. */
  mode?: 'single' | 'multiple';
  /** Automatically shows `SearchBar` when `tags.length > searchThreshold`. Defaults to `8`. */
  searchThreshold?: number;
  /** Placeholder text for the quick search bar. Defaults to `'Buscar etiquetas...'`. */
  searchPlaceholder?: string;
  /** Maximum visible tags when collapsed (selected tags always stay visible). */
  maxVisible?: number;
  /** Initial expanded state when collapsible. Defaults to `false`. */
  defaultExpanded?: boolean;
  /** Label formatter for the expand button. */
  expandLabel?: (hiddenCount: number) => string;
  /** Label for the collapse button. Defaults to `'Ver menos'`. */
  collapseLabel?: string;
  /** Optional inline tag creation callback invoked when query has no exact match. */
  onCreateTag?: (label: string) => void | Promise<void>;
  /** Label formatter for the inline create button. */
  createTagLabel?: (query: string) => string;
  /** Text shown when no tags match and creation is unavailable. Defaults to `'Sin etiquetas'`. */
  emptyLabel?: string;
  /** Disables all interactions. */
  disabled?: boolean;
  /** Optional outer container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional testID. */
  testID?: string;
}

const defaultExpandLabel = (hiddenCount: number) => `Ver ${hiddenCount} más`;
const defaultCreateTagLabel = (query: string) => `Crear "${query}"`;

export function TagSelector({
  tags,
  selectedIds,
  onChange,
  mode = 'multiple',
  searchThreshold = 8,
  searchPlaceholder = 'Buscar etiquetas...',
  maxVisible,
  defaultExpanded = false,
  expandLabel = defaultExpandLabel,
  collapseLabel = 'Ver menos',
  onCreateTag,
  createTagLabel = defaultCreateTagLabel,
  emptyLabel = 'Sin etiquetas',
  disabled = false,
  style,
  testID,
}: TagSelectorProps) {
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;
  const showSearch = tags.length > searchThreshold;

  const styles = useThemedStyles((theme) => ({
    container: {
      gap: theme.spacing.sm,
    },
    chipsWrap: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: theme.spacing.xs,
    },
  }));

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const filteredTags = useMemo(() => {
    if (!isSearching) return tags;
    const lower = trimmedQuery.toLowerCase();
    return tags.filter((tag) => tag.label.toLowerCase().includes(lower));
  }, [tags, isSearching, trimmedQuery]);

  const hasExactMatch = useMemo(() => {
    if (!isSearching) return false;
    const lower = trimmedQuery.toLowerCase();
    return tags.some((tag) => tag.label.trim().toLowerCase() === lower);
  }, [tags, isSearching, trimmedQuery]);

  const { visibleItems, hiddenCount, isCollapsible, expanded, toggleExpanded } =
    useCollapsibleSelection({
      items: filteredTags,
      selectedKeys: selectedSet,
      getKey: (tag) => tag.id,
      maxVisible: isSearching ? undefined : maxVisible,
      defaultExpanded,
    });

  const handleToggle = (id: string) => {
    if (disabled) return;
    if (mode === 'single') {
      onChange(selectedSet.has(id) ? [] : [id]);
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

  const handleCreate = () => {
    if (!onCreateTag || !isSearching || hasExactMatch || disabled) return;
    void onCreateTag(trimmedQuery);
    setQuery('');
  };

  const canCreate = Boolean(onCreateTag) && isSearching && !hasExactMatch;

  return (
    <View testID={testID} style={[styles.container, style]}>
      {showSearch ? (
        <SearchBar
          testID={testID ? `${testID}-search` : undefined}
          value={query}
          onChangeText={setQuery}
          onClear={() => setQuery('')}
          placeholder={searchPlaceholder}
          disabled={disabled}
        />
      ) : null}

      <View style={styles.chipsWrap}>
        {visibleItems.map((tag) => (
          <TagChip
            key={tag.id}
            testID={testID ? `${testID}-tag-${tag.id}` : undefined}
            label={tag.label}
            color={tag.color}
            disabled={disabled || tag.disabled}
            selected={selectedSet.has(tag.id)}
            onPress={() => handleToggle(tag.id)}
          />
        ))}

        {!isSearching && isCollapsible ? (
          <Button
            testID={testID ? `${testID}-toggle` : undefined}
            variant="ghost"
            size="sm"
            disabled={disabled}
            onPress={toggleExpanded}
          >
            {expanded ? collapseLabel : expandLabel(hiddenCount)}
          </Button>
        ) : null}
      </View>

      {canCreate ? (
        <View style={localStyles.createRow}>
          <Button
            testID={testID ? `${testID}-create` : undefined}
            variant="outline"
            size="sm"
            disabled={disabled}
            onPress={handleCreate}
          >
            {createTagLabel(trimmedQuery)}
          </Button>
        </View>
      ) : null}

      {visibleItems.length === 0 && !canCreate ? (
        <Typography variant="bodySm" color="baseContentMuted">
          {emptyLabel}
        </Typography>
      ) : null}
    </View>
  );
}

const localStyles = StyleSheet.create({
  createRow: {
    alignSelf: 'flex-start',
  },
});
