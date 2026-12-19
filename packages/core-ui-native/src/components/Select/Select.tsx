import React, { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '../../theme/useTheme';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { SelectionField } from '../SelectionField';
import { Typography } from '../Typography';

export interface SelectOption<T extends string = string> {
  /** Option value identifier. */
  value: T;
  /** Primary display label. */
  label: string;
  /** Optional supporting description. */
  description?: string;
  /** Disables selection of this option. */
  disabled?: boolean;
  /** Optional leading slot (icon, avatar, badge). */
  leftSlot?: ReactNode;
}

export interface SelectBaseProps<T extends string = string> {
  /** Available options to choose from. */
  options: readonly SelectOption<T>[];
  /** Field label rendered above the trigger. */
  label?: string;
  /** Placeholder shown when no value is selected. Defaults to `'Seleccionar...'`. */
  placeholder?: string;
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
  /** Message shown when `options` is empty. Defaults to `'Sin opciones disponibles'`. */
  emptyText?: string;
  /** Optional title for the picker bottom sheet; defaults to `label` or `'Seleccionar opción'`. */
  sheetTitle?: string;
  /** Optional leading icon in the trigger field. */
  leftIcon?: ReactNode;
  /** Optional outer container style. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

export interface SelectSingleProps<T extends string = string> extends SelectBaseProps<T> {
  /** Single-selection mode. */
  multiple?: false;
  /** Controlled selected value. */
  value?: T;
  /** Initial selected value for uncontrolled mode. */
  defaultValue?: T;
  /** Called when the user selects an option. */
  onValueChange?: (value: T) => void;
}

export interface SelectMultipleProps<T extends string = string> extends SelectBaseProps<T> {
  /** Multiple-selection mode. */
  multiple: true;
  /** Controlled selected values. */
  value?: readonly T[];
  /** Initial selected values for uncontrolled mode. */
  defaultValue?: readonly T[];
  /** Called when the selection changes. */
  onValueChange?: (value: T[]) => void;
  /** Done button label in multiple mode. Defaults to `'Listo'`. */
  doneLabel?: string;
  /** Maximum selected labels joined in the trigger before summarizing. Defaults to `2`. */
  maxDisplayedLabels?: number;
}

export type SelectProps<T extends string = string> = SelectSingleProps<T> | SelectMultipleProps<T>;

export function Select<T extends string = string>(props: SelectProps<T>) {
  const {
    options,
    label,
    placeholder = 'Seleccionar...',
    helperText,
    errorText,
    required = false,
    loading = false,
    disabled = false,
    emptyText = 'Sin opciones disponibles',
    sheetTitle,
    leftIcon,
    containerStyle,
    testID,
  } = props;
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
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

  const handleSelect = (option: SelectOption<T>) => {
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
    setOpen(false);
  };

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
        leftIcon={leftIcon}
        containerStyle={containerStyle}
        onPress={() => setOpen(true)}
      />

      <BottomSheet
        visible={open}
        onClose={() => setOpen(false)}
        title={sheetTitle ?? label ?? 'Seleccionar opción'}
        showCloseButton
        testID={testID ? `${testID}-sheet` : undefined}
        footer={
          props.multiple ? (
            <Button
              testID={testID ? `${testID}-done` : undefined}
              fullWidth
              onPress={() => setOpen(false)}
            >
              {props.doneLabel ?? 'Listo'}
            </Button>
          ) : undefined
        }
      >
        {options.length === 0 ? (
          <View style={[styles.emptyBox, { paddingVertical: theme.spacing.xl }]}>
            <Typography variant="bodySm" color="baseContent" align="center" style={styles.muted}>
              {emptyText}
            </Typography>
          </View>
        ) : (
          <View
            style={[styles.list, { gap: theme.spacing.xs }]}
            accessibilityRole={isMultiple ? undefined : 'radiogroup'}
          >
            {options.map((option) => {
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
                  {option.leftSlot ? <View style={styles.slot}>{option.leftSlot}</View> : null}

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
      </BottomSheet>
    </>
  );
}

export const PickerField = Select;
export type PickerFieldProps<T extends string = string> = SelectProps<T>;

const styles = StyleSheet.create({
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
  slot: {
    justifyContent: 'center',
    alignItems: 'center',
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
