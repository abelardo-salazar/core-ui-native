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

export interface ComboboxBaseProps<T extends string = string> {
  /** Available options to search and select. */
  options: readonly ComboboxOption<T>[];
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

export interface ComboboxSingleProps<T extends string = string> extends ComboboxBaseProps<T> {
  /** Single-selection mode. */
  multiple?: false;
  /** Controlled selected value. */
  value?: T;
  /** Initial selected value for uncontrolled mode. */
  defaultValue?: T;
  /** Called when the user selects or clears an option. */
  onValueChange?: (value: T | undefined) => void;
}

export interface ComboboxMultipleProps<T extends string = string> extends ComboboxBaseProps<T> {
  /** Multiple-selection mode. */
  multiple: true;
  /** Controlled selected values. */
  value?: readonly T[];
  /** Initial selected values for uncontrolled mode. */
  defaultValue?: readonly T[];
  /** Called when the selection changes or is cleared. */
  onValueChange?: (value: T[]) => void;
  /** Done button label in multiple mode. Defaults to `'Listo'`. */
  doneLabel?: string;
  /** Maximum selected labels joined in the trigger before summarizing. Defaults to `2`. */
  maxDisplayedLabels?: number;
}

export type ComboboxProps<T extends string = string> =
  ComboboxSingleProps<T> | ComboboxMultipleProps<T>;

export function Combobox<T extends string = string>(props: ComboboxProps<T>) {
  const {
    options,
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
  } = props;
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [internalSingle, setInternalSingle] = useState<T | undefined>(
    props.multiple ? undefined : props.defaultValue,
  );
  const [internalMultiple, setInternalMultiple] = useState<T[]>(
    props.multiple ? [...(props.defaultValue ?? [])] : [],
  );

  const isMultiple = Boolean(props.multiple);
  const isControlled = props.value !== undefined;
  const activeSingle = !props.multiple ? (isControlled ? props.value : internalSingle) : undefined;
  const activeMultiple: readonly T[] = props.multiple
    ? isControlled
      ? (props.value ?? [])
      : internalMultiple
    : [];

  const displayValue = (() => {
    if (!props.multiple) {
      return options.find((item) => item.value === activeSingle)?.label;
    }
    if (activeMultiple.length === 0) {
      return undefined;
    }
    const maxLabels = props.maxDisplayedLabels ?? 2;
    const selectedLabels = options
      .filter((item) => activeMultiple.includes(item.value))
      .map((item) => item.label);
    if (selectedLabels.length <= maxLabels) {
      return selectedLabels.join(', ');
    }
    return `${selectedLabels.length} seleccionados`;
  })();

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
    if (props.multiple) {
      const next = activeMultiple.includes(option.value)
        ? activeMultiple.filter((v) => v !== option.value)
        : [...activeMultiple, option.value];
      if (!isControlled) {
        setInternalMultiple(next);
      }
      props.onValueChange?.(next);
      return;
    }
    if (!isControlled) {
      setInternalSingle(option.value);
    }
    props.onValueChange?.(option.value);
    closeSheet();
  };

  const handleClear = () => {
    if (props.multiple) {
      if (!isControlled) {
        setInternalMultiple([]);
      }
      props.onValueChange?.([]);
      return;
    }
    if (!isControlled) {
      setInternalSingle(undefined);
    }
    props.onValueChange?.(undefined);
    closeSheet();
  };

  const hasSelection = isMultiple ? activeMultiple.length > 0 : activeSingle !== undefined;
  const showFooter = (clearable && hasSelection) || isMultiple;

  return (
    <>
      <SelectionField
        testID={testID}
        label={label}
        value={displayValue}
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
          showFooter ? (
            <View style={[styles.footerActions, { gap: theme.spacing.sm }]}>
              {clearable && hasSelection ? (
                <Button
                  testID={testID ? `${testID}-clear` : undefined}
                  variant="ghost"
                  fullWidth={!isMultiple}
                  onPress={handleClear}
                >
                  {clearLabel}
                </Button>
              ) : null}
              {props.multiple ? (
                <Button
                  testID={testID ? `${testID}-done` : undefined}
                  fullWidth={!(clearable && hasSelection)}
                  onPress={closeSheet}
                >
                  {props.doneLabel ?? 'Listo'}
                </Button>
              ) : null}
            </View>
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
            <View
              style={[styles.list, { gap: theme.spacing.xs }]}
              accessibilityRole={isMultiple ? undefined : 'radiogroup'}
            >
              {filteredOptions.map((option) => {
                const selected = isMultiple
                  ? activeMultiple.includes(option.value)
                  : option.value === activeSingle;
                const optionDisabled = Boolean(option.disabled);

                return (
                  <Pressable
                    key={option.value}
                    testID={testID ? `${testID}-option-${option.value}` : undefined}
                    disabled={optionDisabled}
                    onPress={optionDisabled ? undefined : () => handleSelect(option)}
                    accessibilityRole={isMultiple ? 'checkbox' : 'radio'}
                    accessibilityLabel={option.label}
                    accessibilityState={
                      isMultiple
                        ? { checked: selected, disabled: optionDisabled }
                        : { selected, disabled: optionDisabled }
                    }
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
  footerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
});
