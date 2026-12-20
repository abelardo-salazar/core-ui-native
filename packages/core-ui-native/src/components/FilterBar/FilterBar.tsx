import React, { type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { useThemedStyles } from '../../theme/useThemedStyles';
import { Button } from '../Button';
import { Chip } from '../Chip';
import { ScrollRow } from '../ScrollRow';
import { SearchBar } from '../SearchBar';

export interface FilterOption {
  id: string;
  label: string;
  selected?: boolean;
  disabled?: boolean;
  leftIcon?: ReactNode;
  dismissible?: boolean;
}

export interface FilterBarProps {
  /** Current search query text. */
  searchValue?: string;
  /** Called when search text changes. */
  onSearchChange?: (text: string) => void;
  /** Placeholder text for the `SearchBar`. */
  searchPlaceholder?: string;
  /** Shows loading indicator in the `SearchBar`. */
  searchLoading?: boolean;
  /** Controls visibility of the `SearchBar`. Defaults to `true` when `onSearchChange` is provided. */
  showSearch?: boolean;
  /** Filter chip definitions rendered in a horizontal `ScrollRow`. */
  filters: FilterOption[];
  /** Called when a filter chip is pressed. */
  onFilterPress?: (id: string) => void;
  /** Called when a dismissible filter chip's close icon is pressed. */
  onFilterDismiss?: (id: string) => void;
  /** Called when the clear-all action is pressed. */
  onClearAll?: () => void;
  /** Label for the clear-all action. Defaults to `'Limpiar filtros'`. */
  clearAllLabel?: string;
  /** Overrides automatic visibility of the clear-all button. */
  showClearAll?: boolean;
  /** Optional container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function FilterBar({
  searchValue = '',
  onSearchChange,
  searchPlaceholder,
  searchLoading = false,
  showSearch,
  filters,
  onFilterPress,
  onFilterDismiss,
  onClearAll,
  clearAllLabel = 'Limpiar filtros',
  showClearAll,
  style,
  testID,
}: FilterBarProps) {
  const styles = useThemedStyles((theme) => ({
    container: {
      gap: theme.spacing.sm,
    },
    chipsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    scroll: {
      flex: 1,
    },
  }));

  const shouldShowSearch = showSearch ?? Boolean(onSearchChange);
  const hasActiveFilters =
    searchValue.trim().length > 0 || filters.some((f) => Boolean(f.selected));
  const shouldShowClear = showClearAll ?? (Boolean(onClearAll) && hasActiveFilters);

  return (
    <View testID={testID} style={[styles.container, style]}>
      {shouldShowSearch && onSearchChange ? (
        <SearchBar
          testID={testID ? `${testID}-search` : undefined}
          value={searchValue}
          onChangeText={onSearchChange}
          placeholder={searchPlaceholder}
          loading={searchLoading}
          onClear={() => onSearchChange('')}
        />
      ) : null}

      {filters.length > 0 || shouldShowClear ? (
        <View style={styles.chipsRow}>
          <ScrollRow gap="sm" style={styles.scroll}>
            {filters.map((filter) => (
              <Chip
                key={filter.id}
                testID={testID ? `${testID}-chip-${filter.id}` : undefined}
                label={filter.label}
                selected={filter.selected}
                disabled={filter.disabled}
                leftIcon={filter.leftIcon}
                variant={filter.selected ? 'primary' : 'outline'}
                onPress={onFilterPress ? () => onFilterPress(filter.id) : undefined}
                onDismiss={
                  filter.dismissible && onFilterDismiss
                    ? () => onFilterDismiss(filter.id)
                    : undefined
                }
              />
            ))}
            {shouldShowClear && onClearAll ? (
              <Button
                testID={testID ? `${testID}-clear` : undefined}
                variant="ghost"
                size="sm"
                onPress={onClearAll}
                accessibilityLabel={clearAllLabel}
              >
                {clearAllLabel}
              </Button>
            ) : null}
          </ScrollRow>
        </View>
      ) : null}
    </View>
  );
}
