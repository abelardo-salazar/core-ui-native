import React, { type ReactNode, useId, useMemo, useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useCollapsibleSelection } from '../../hooks/useCollapsibleSelection';
import { useTheme } from '../../theme/useTheme';
import type { CoreUIColors } from '../../tokens/theme';
import { Typography } from '../Typography';
import { FieldContainer } from '../_internal/FieldContainer';
import { getMinTouchHitSlop } from '../_internal/touchTarget';

export type VisualRadioVariant = 'grid' | 'pills';
export type VisualRadioGroupMode = 'single' | 'multiple';

export interface VisualRadioOption {
  /** Unique value represented by this option. */
  value: string;
  /** Short visible and accessible label. */
  label: string;
  /** Optional icon node rendered inside the card or pill. */
  icon?: ReactNode;
  /** Optional semantic color key (e.g. `'primary'`, `'success'`) or CSS/hex color string. */
  color?: string;
  /** Disables this specific option. */
  disabled?: boolean;
}

interface VisualRadioGroupBaseProps {
  /** Optional field label associated with the group via `aria-labelledby`. */
  label?: string;
  /** Available visual options. */
  options: readonly VisualRadioOption[];
  /** Visual layout variant. Defaults to `'grid'`. */
  variant?: VisualRadioVariant;
  /** Explicit column count override for the `'grid'` variant. */
  columns?: number;
  /** Responsive column count for viewports `>= 640px` when `columns` is not set. Defaults to `5`. */
  columnsSm?: number;
  /** Maximum number of visible options before collapsing behind a `"Ver más (+N)"` toggle. */
  maxVisible?: number;
  /** Stretches the group and grid container to full container width. Defaults to `false`. */
  fullWidth?: boolean;
  /** Disables all options in the group. */
  disabled?: boolean;
  /** Marks the field as required. */
  required?: boolean;
  /** Supporting helper text. */
  helperText?: string;
  /** Validation error message. */
  errorText?: string;
  /** Optional outer container style. */
  style?: StyleProp<ViewStyle>;
  /** Optional test identifier. */
  testID?: string;
}

export interface VisualRadioGroupSingleProps extends VisualRadioGroupBaseProps {
  /** Selection mode. Defaults to `'single'`. */
  mode?: 'single';
  /** Allows pressing the currently selected option to clear the selection. Defaults to `false`. */
  allowDeselect?: false;
  /** Controlled selected value. */
  value?: string;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: string;
  /** Callback invoked when the selected value changes. */
  onChange?: (value: string) => void;
}

export interface VisualRadioGroupSingleDeselectProps extends VisualRadioGroupBaseProps {
  /** Selection mode. Defaults to `'single'`. */
  mode?: 'single';
  /** Allows pressing the currently selected option to clear the selection. */
  allowDeselect: true;
  /** Controlled selected value. */
  value?: string;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: string;
  /** Callback invoked when the selected value changes (or `undefined` when deselected). */
  onChange?: (value: string | undefined) => void;
}

export interface VisualRadioGroupMultipleProps extends VisualRadioGroupBaseProps {
  /** Selection mode. */
  mode: 'multiple';
  allowDeselect?: never;
  /** Controlled selected values. */
  value?: readonly string[];
  /** Initial selected values for uncontrolled usage. */
  defaultValue?: readonly string[];
  /** Callback invoked when the selected values change. */
  onChange?: (value: string[]) => void;
}

export type VisualRadioGroupProps =
  VisualRadioGroupSingleProps | VisualRadioGroupSingleDeselectProps | VisualRadioGroupMultipleProps;

export type VisualMultiSelectGroupProps = Omit<VisualRadioGroupMultipleProps, 'mode'>;

export type EntityPickerOption = VisualRadioOption;
export type EntityPickerProps = VisualRadioGroupProps;

interface KeyboardEventLike {
  key: string;
  preventDefault?: () => void;
}

interface FocusableNode {
  focus?: () => void;
}

const getOptionKey = (opt: VisualRadioOption) => opt.value;

function resolveOptionColor(color: string | undefined, colors: CoreUIColors): string | undefined {
  if (!color) {
    return undefined;
  }
  if (color in colors) {
    return colors[color as keyof CoreUIColors];
  }
  return color;
}

function getTintedBackground(color: string, alphaHex: string): string {
  const trimmed = color.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
    return `${trimmed}${alphaHex}`;
  }
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const r = trimmed[1];
    const g = trimmed[2];
    const b = trimmed[3];
    return `#${r}${r}${g}${g}${b}${b}${alphaHex}`;
  }
  return trimmed;
}

export function VisualRadioGroup(props: VisualRadioGroupProps) {
  const {
    label,
    value,
    defaultValue,
    onChange,
    options,
    variant = 'grid',
    columns,
    columnsSm = 5,
    maxVisible,
    fullWidth = false,
    disabled = false,
    required = false,
    helperText,
    errorText,
    style,
    testID,
    mode = 'single',
    allowDeselect = false,
  } = props as VisualRadioGroupBaseProps & {
    mode?: VisualRadioGroupMode;
    allowDeselect?: boolean;
    value?: string | readonly string[];
    defaultValue?: string | readonly string[];
    onChange?: (value: string | string[] | undefined) => void;
  };

  const { theme } = useTheme();
  const pillHitSlop = getMinTouchHitSlop(36, 36, theme.metrics.minTouchTarget);
  const toggleHitSlop = getMinTouchHitSlop(32, 32, theme.metrics.minTouchTarget);
  const { width } = useWindowDimensions();
  const generatedId = useId();
  const labelId = `visual-radio-label-${generatedId}`;

  const isMultiple = mode === 'multiple';
  const [internalSingle, setInternalSingle] = useState<string | undefined>(
    !isMultiple ? (defaultValue as string | undefined) : undefined,
  );
  const [internalMultiple, setInternalMultiple] = useState<string[]>(
    isMultiple ? [...((defaultValue as readonly string[] | undefined) ?? [])] : [],
  );
  const itemRefs = useRef<Record<string, FocusableNode | null>>({});

  const isControlled = value !== undefined;
  const selectedSingle = isControlled ? (value as string | undefined) : internalSingle;
  const selectedMultiple = useMemo(
    () => (isControlled ? [...((value as readonly string[] | undefined) ?? [])] : internalMultiple),
    [isControlled, value, internalMultiple],
  );

  const selectedKeys = useMemo(
    () => (isMultiple ? selectedMultiple : selectedSingle ? [selectedSingle] : []),
    [isMultiple, selectedMultiple, selectedSingle],
  );

  const {
    visibleItems: visibleOptions,
    hiddenCount,
    isCollapsible: hasCollapsibleOverflow,
    expanded,
    toggleExpanded,
  } = useCollapsibleSelection({
    items: options,
    selectedKeys,
    getKey: getOptionKey,
    maxVisible,
  });

  const enabledVisibleOptions = useMemo(
    () => visibleOptions.filter((opt) => !(disabled || opt.disabled)),
    [disabled, visibleOptions],
  );

  const activeTabValue = useMemo(() => {
    if (selectedSingle && enabledVisibleOptions.some((opt) => opt.value === selectedSingle)) {
      return selectedSingle;
    }
    return enabledVisibleOptions[0]?.value;
  }, [enabledVisibleOptions, selectedSingle]);

  const selectValue = (nextValue: string) => {
    if (disabled) {
      return;
    }
    const target = options.find((opt) => opt.value === nextValue);
    if (!target || target.disabled) {
      return;
    }

    if (isMultiple) {
      const next = selectedMultiple.includes(nextValue)
        ? selectedMultiple.filter((v) => v !== nextValue)
        : [...selectedMultiple, nextValue];
      if (!isControlled) {
        setInternalMultiple(next);
      }
      onChange?.(next);
      return;
    }

    if (allowDeselect && selectedSingle === nextValue) {
      if (!isControlled) {
        setInternalSingle(undefined);
      }
      onChange?.(undefined);
      return;
    }

    if (!isControlled) {
      setInternalSingle(nextValue);
    }
    onChange?.(nextValue);
  };

  const handleKeyDown = (currentValue: string, event: KeyboardEventLike) => {
    if (disabled || enabledVisibleOptions.length === 0) {
      return;
    }

    const { key } = event;
    if (key === ' ' || key === 'Enter') {
      event.preventDefault?.();
      selectValue(currentValue);
      return;
    }

    if (isMultiple) {
      return;
    }

    const currentIndex = enabledVisibleOptions.findIndex((opt) => opt.value === currentValue);
    let nextOption: VisualRadioOption | undefined;

    if (key === 'ArrowRight' || key === 'ArrowDown') {
      event.preventDefault?.();
      const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % enabledVisibleOptions.length;
      nextOption = enabledVisibleOptions[nextIndex];
    } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
      event.preventDefault?.();
      const prevIndex =
        currentIndex === -1
          ? enabledVisibleOptions.length - 1
          : (currentIndex - 1 + enabledVisibleOptions.length) % enabledVisibleOptions.length;
      nextOption = enabledVisibleOptions[prevIndex];
    } else if (key === 'Home') {
      event.preventDefault?.();
      nextOption = enabledVisibleOptions[0];
    } else if (key === 'End') {
      event.preventDefault?.();
      nextOption = enabledVisibleOptions[enabledVisibleOptions.length - 1];
    }

    if (nextOption) {
      if (!isControlled) {
        setInternalSingle(nextOption.value);
      }
      onChange?.(nextOption.value);
      itemRefs.current[nextOption.value]?.focus?.();
    }
  };

  const columnCount = Math.max(1, Math.floor(columns ?? (width >= 640 ? columnsSm : 4)));

  const renderOption = (option: VisualRadioOption) => {
    const isDisabled = disabled || Boolean(option.disabled);
    const selected = isMultiple
      ? selectedMultiple.includes(option.value)
      : selectedSingle === option.value;
    const resolvedColor = resolveOptionColor(option.color, theme.colors);
    const accentColor = resolvedColor ?? theme.colors.primary;
    const selectedBg = resolvedColor
      ? getTintedBackground(resolvedColor, '1A')
      : getTintedBackground(theme.colors.primary, '14');
    const isTabbable = isMultiple ? !isDisabled : !isDisabled && activeTabValue === option.value;

    const optionRole = isMultiple ? ('checkbox' as const) : ('radio' as const);
    const webAccessibilityProps = {
      role: optionRole,
      'aria-checked': selected,
      'aria-disabled': isDisabled,
      tabIndex: isTabbable ? 0 : -1,
      onKeyDown: (event: KeyboardEventLike) => handleKeyDown(option.value, event),
    };

    const dotNode = resolvedColor ? (
      <View
        style={[
          styles.colorDot,
          {
            backgroundColor: resolvedColor,
          },
        ]}
      />
    ) : null;

    if (variant === 'pills') {
      return (
        <Pressable
          key={option.value}
          ref={(node) => {
            itemRefs.current[option.value] = node as FocusableNode | null;
          }}
          testID={testID ? `${testID}-option-${option.value}` : undefined}
          disabled={isDisabled}
          onPress={isDisabled ? undefined : () => selectValue(option.value)}
          hitSlop={pillHitSlop}
          accessibilityRole={optionRole}
          accessibilityLabel={option.label}
          accessibilityState={{ checked: selected, disabled: isDisabled }}
          {...(webAccessibilityProps as object)}
          style={({ pressed }) => [
            styles.pill,
            {
              borderRadius: theme.radii.pill,
              paddingHorizontal: theme.spacing.md,
              paddingVertical: theme.spacing.xs,
              gap: theme.spacing.xs,
              borderWidth: selected ? 1.5 : 1,
              borderColor: selected ? accentColor : theme.colors.base300,
              backgroundColor: selected
                ? selectedBg
                : pressed && !isDisabled
                  ? theme.colors.base200
                  : theme.colors.base100,
              opacity: isDisabled ? 0.45 : 1,
            },
          ]}
        >
          {option.icon ? <View style={styles.iconSlot}>{option.icon}</View> : dotNode}
          <Typography
            variant="label"
            weight={selected ? 'bold' : 'medium'}
            style={{ color: selected ? accentColor : theme.colors.baseContent }}
            numberOfLines={1}
          >
            {option.label}
          </Typography>
        </Pressable>
      );
    }

    return (
      <Pressable
        key={option.value}
        ref={(node) => {
          itemRefs.current[option.value] = node as FocusableNode | null;
        }}
        testID={testID ? `${testID}-option-${option.value}` : undefined}
        disabled={isDisabled}
        onPress={isDisabled ? undefined : () => selectValue(option.value)}
        accessibilityRole={optionRole}
        accessibilityLabel={option.label}
        accessibilityState={{ checked: selected, disabled: isDisabled }}
        {...(webAccessibilityProps as object)}
        style={({ pressed }) => [
          styles.card,
          {
            minHeight: Math.max(theme.metrics.minTouchTarget + 16, 60),
            borderRadius: theme.radii.box,
            paddingHorizontal: theme.spacing.xs,
            paddingVertical: theme.spacing.sm,
            gap: theme.spacing.xs,
            borderWidth: selected ? 2 : 1,
            borderColor: selected ? accentColor : theme.colors.base300,
            backgroundColor: selected
              ? selectedBg
              : pressed && !isDisabled
                ? theme.colors.base200
                : theme.colors.base100,
            opacity: isDisabled ? 0.45 : 1,
          },
        ]}
      >
        <View style={styles.cardVisual}>
          {option.icon ? (
            <View
              style={[
                styles.iconBadge,
                {
                  borderRadius: theme.radii.md,
                  backgroundColor: resolvedColor
                    ? getTintedBackground(resolvedColor, '24')
                    : theme.colors.base200,
                },
              ]}
            >
              {option.icon}
            </View>
          ) : dotNode ? (
            dotNode
          ) : null}
        </View>
        <Typography
          variant="caption"
          weight={selected ? 'bold' : 'medium'}
          style={[styles.cardLabel, { color: selected ? accentColor : theme.colors.baseContent }]}
          numberOfLines={1}
        >
          {option.label}
        </Typography>
      </Pressable>
    );
  };

  const rows: (VisualRadioOption | null)[][] = [];
  if (variant === 'grid') {
    for (let i = 0; i < visibleOptions.length; i += columnCount) {
      const row: (VisualRadioOption | null)[] = visibleOptions.slice(i, i + columnCount);
      while (row.length < columnCount) {
        row.push(null);
      }
      rows.push(row);
    }
  }

  const groupWebProps = {
    role: isMultiple ? ('group' as const) : ('radiogroup' as const),
    'aria-labelledby': label ? labelId : undefined,
  };

  return (
    <FieldContainer
      label={label}
      required={required}
      helperText={helperText}
      errorText={errorText}
      disabled={disabled}
      nativeID={label ? labelId : undefined}
      style={[fullWidth && styles.fullWidth, style]}
    >
      <View
        testID={testID}
        accessibilityRole={isMultiple ? undefined : 'radiogroup'}
        accessibilityLabelledBy={label ? labelId : undefined}
        {...(groupWebProps as object)}
        style={[styles.group, fullWidth && styles.fullWidth, { gap: theme.spacing.sm }]}
      >
        {variant === 'grid' ? (
          <View style={[styles.grid, fullWidth && styles.fullWidth, { gap: theme.spacing.sm }]}>
            {rows.map((row, rowIndex) => (
              <View key={`row-${rowIndex}`} style={[styles.row, { gap: theme.spacing.sm }]}>
                {row.map((option, colIndex) =>
                  option ? (
                    <View key={option.value} style={styles.cell}>
                      {renderOption(option)}
                    </View>
                  ) : (
                    <View key={`spacer-${rowIndex}-${colIndex}`} style={styles.cell} />
                  ),
                )}
              </View>
            ))}
          </View>
        ) : (
          <View style={[styles.pills, fullWidth && styles.fullWidth, { gap: theme.spacing.sm }]}>
            {visibleOptions.map(renderOption)}
          </View>
        )}

        {hasCollapsibleOverflow ? (
          <Pressable
            testID={testID ? `${testID}-toggle` : undefined}
            accessibilityRole="button"
            disabled={disabled}
            onPress={toggleExpanded}
            hitSlop={toggleHitSlop}
            style={({ pressed }) => [
              styles.toggleButton,
              {
                borderRadius: theme.radii.btn,
                paddingVertical: theme.spacing.xs,
                paddingHorizontal: theme.spacing.sm,
                backgroundColor: pressed && !disabled ? theme.colors.base200 : 'transparent',
                opacity: disabled ? 0.45 : 1,
              },
            ]}
          >
            <Typography variant="label" color="primary">
              {expanded ? 'Ver menos' : `Ver más (+${hiddenCount})`}
            </Typography>
          </Pressable>
        ) : null}
      </View>
    </FieldContainer>
  );
}

export function VisualMultiSelectGroup(props: VisualMultiSelectGroupProps) {
  return <VisualRadioGroup {...props} mode="multiple" />;
}

export const EntityPicker = VisualRadioGroup;

const styles = StyleSheet.create({
  fullWidth: {
    width: '100%',
  },
  group: {
    alignItems: 'flex-start',
  },
  grid: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    width: '100%',
  },
  cell: {
    flex: 1,
    minWidth: 0,
  },
  card: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardVisual: {
    minHeight: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadge: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardLabel: {
    textAlign: 'center',
  },
  pills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 36,
  },
  iconSlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  toggleButton: {
    alignSelf: 'flex-start',
  },
});
