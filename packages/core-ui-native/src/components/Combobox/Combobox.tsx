import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { SearchBar } from '../SearchBar';
import { SelectionField } from '../SelectionField';
import { Typography } from '../Typography';

export interface ComboboxOption<T extends string = string> {
  /** Option value identifier. */
  value: T;
  /** Primary display label. */
  label: string;
  /** Optional supporting description. */
  description?: string;
  /** Additional search keywords. */
  keywords?: readonly string[];
  /** Disables selection of this option. */
  disabled?: boolean;
}

export interface ComboboxProps<T extends string = string> {
  /** Available options to search and select. */
  options: readonly ComboboxOption<T>[];
  /** Controlled selected value. */
  value?: T;
  /** Initial selected value for uncontrolled mode. */
  defaultValue?: T;
  /** Called when the user selects or clears an option. */
  onValueChange?: (value: T | undefined) => void;
  /** Field label rendered above the trigger. */
  label?: string;
  /** Placeholder shown when no value is selected. Defaults to `'Buscar y seleccionar...'`. */
  placeholder?: string;
  /** Placeholder for the search input inside the sheet. Defaults to `'Filtrar opciones...'`. */
  searchPlaceholder?: string;
  /** Supporting helper text rendered below when there is no error. */
  helperText?: string;
  /** Validation error message. */
  errorText?: string;
  /** Marks the field as required. */
  required?: boolean;
  /** Shows loading indicator and disables opening. */
  loading?: boolean;
  /** Disables interaction. */
  disabled?: boolean;
  /** Allows clearing the current selection. Defaults to `false`. */
  clearable?: boolean;
  /** Label for the clear selection button. Defaults to `'Limpiar selección'`. */
  clearLabel?: string;
  /** Message shown when no options match the query. Defaults to `'No se encontraron resultados'`. */
  emptyText?: string;
  /** Optional title for the picker bottom sheet. */
  sheetTitle?: string;
  /** Optional custom filter predicate. */
  filterOption?: (option: ComboboxOption<T>, query: string) => boolean;
  /** Optional outer container style. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export function Combobox<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  label,
  placeholder = 'Buscar y seleccionar...',
  searchPlaceholder = 'Filtrar opciones...',
  helperText,
  errorText,
  required = false,
  loading = false,
  disabled = false,
  clearable = false,
  clearLabel = 'Limpiar selección',
  emptyText = 'No se encontraron resultados',
  sheetTitle,
  filterOption,
  containerStyle,
  testID,
}: ComboboxProps<T>) {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [internalValue, setInternalValue] = useState<T | undefined>(defaultValue);

  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;
  const selectedOption = options.find((item) => item.value === activeValue);

  const filteredOptions = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return options;
    }
    return options.filter((option) => {
      if (filterOption) {
        return filterOption(option, normalized);
      }
      const inLabel = option.label.toLowerCase().includes(normalized);
      const inDescription = option.description?.toLowerCase().includes(normalized) ?? false;
      const inKeywords =
        option.keywords?.some((kw) => kw.toLowerCase().includes(normalized)) ?? false;
      return inLabel || inDescription || inKeywords;
    });
  }, [filterOption, options, query]);

  const closeSheet = () => {
    setOpen(false);
    setQuery('');
  };

  const handleSelect = (option: ComboboxOption<T>) => {
    if (option.disabled) {
      return;
    }
    if (!isControlled) {
      setInternalValue(option.value);
    }
    onValueChange?.(option.value);
    closeSheet();
  };

  const handleClear = () => {
    if (!isControlled) {
      setInternalValue(undefined);
    }
    onValueChange?.(undefined);
    closeSheet();
  };

  return (
    <>
      <SelectionField
        testID={testID}
        label={label}
        value={selectedOption?.label}
        placeholder={placeholder}
        helperText={helperText}
        errorText={errorText}
        required={required}
        loading={loading}
        disabled={disabled}
        containerStyle={containerStyle}
        onPress={() => setOpen(true)}
      />

      <BottomSheet
        visible={open}
        onClose={closeSheet}
        title={sheetTitle ?? label ?? 'Buscar opción'}
        showCloseButton
        testID={testID ? `${testID}-sheet` : undefined}
        footer={
          clearable && activeValue !== undefined ? (
            <Button
              testID={testID ? `${testID}-clear` : undefined}
              variant="ghost"
              fullWidth
              onPress={handleClear}
            >
              {clearLabel}
            </Button>
          ) : undefined
        }
      >
        <View style={[styles.content, { gap: theme.spacing.md }]}>
          <SearchBar
            testID={testID ? `${testID}-search` : undefined}
            value={query}
            onChangeText={setQuery}
            onClear={() => setQuery('')}
            placeholder={searchPlaceholder}
          />

          {filteredOptions.length === 0 ? (
            <View style={[styles.emptyBox, { paddingVertical: theme.spacing.lg }]}>
              <Typography variant="bodySm" color="baseContent" align="center" style={styles.muted}>
                {emptyText}
              </Typography>
            </View>
          ) : (
            <View style={[styles.list, { gap: theme.spacing.xs }]} accessibilityRole="radiogroup">
              {filteredOptions.map((option) => {
                const selected = option.value === activeValue;
                const optionDisabled = Boolean(option.disabled);

                return (
                  <Pressable
                    key={option.value}
                    testID={testID ? `${testID}-option-${option.value}` : undefined}
                    disabled={optionDisabled}
                    onPress={optionDisabled ? undefined : () => handleSelect(option)}
                    accessibilityRole="radio"
                    accessibilityLabel={option.label}
                    accessibilityState={{ selected, disabled: optionDisabled }}
                    style={({ pressed }) => [
                      styles.option,
                      {
                        minHeight: theme.metrics.minTouchTarget,
                        borderRadius: theme.radii.btn,
                        paddingHorizontal: theme.spacing.md,
                        paddingVertical: theme.spacing.sm,
                        gap: theme.spacing.sm,
                        backgroundColor: selected
                          ? theme.colors.base200
                          : pressed && !optionDisabled
                            ? theme.colors.base200
                            : 'transparent',
                        borderColor: selected ? theme.colors.primary : 'transparent',
                        borderWidth: 1,
                      },
                      optionDisabled && styles.disabled,
                    ]}
                  >
                    <View style={styles.textColumn}>
                      <Typography
                        variant="body"
                        weight={selected ? 'bold' : 'regular'}
                        color={selected ? 'primary' : 'baseContent'}
                      >
                        {option.label}
                      </Typography>
                      {option.description ? (
                        <Typography variant="caption" color="baseContent" style={styles.muted}>
                          {option.description}
                        </Typography>
                      ) : null}
                    </View>

                    {selected ? (
                      <Typography
                        variant="label"
                        color="primary"
                        accessibilityElementsHidden
                        importantForAccessibility="no"
                      >
                        ✓
                      </Typography>
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>
      </BottomSheet>
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
  },
  list: {
    width: '100%',
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  textColumn: {
    flex: 1,
    gap: 2,
  },
  muted: {
    opacity: 0.72,
  },
  disabled: {
    opacity: 0.45,
  },
});
