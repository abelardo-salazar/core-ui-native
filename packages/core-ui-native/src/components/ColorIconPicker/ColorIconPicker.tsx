import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useCollapsibleSelection } from '../../hooks/useCollapsibleSelection';
import { useTheme } from '../../theme/useTheme';
import { Typography } from '../Typography';
import { getMinTouchHitSlop } from '../_internal/touchTarget';
import { ColorPicker, type ColorSwatchOption } from './ColorPicker';
import { IconPicker, type IconOption } from './IconPicker';

export interface ColorIconValue {
  color: string;
  icon: string;
}

export interface ColorIconPickerLabels {
  /** Label for expanding the collapsed icon list. Accepts a string or formatter receiving `hiddenCount`. */
  showMore?: string | ((hiddenCount: number) => string);
  /** Label for collapsing the expanded icon list. */
  showLess?: string;
}

export interface ColorIconPickerProps {
  /** Available icon options. */
  icons: readonly IconOption[];
  /** Custom color swatch options. Defaults to semantic `CoreUITheme` colors. */
  colors?: readonly ColorSwatchOption[];
  /** Controlled value. */
  value?: ColorIconValue;
  /** Initial value for uncontrolled mode. */
  defaultValue?: ColorIconValue;
  /** Called when either color or icon changes. */
  onChange?: (value: ColorIconValue) => void;
  /** Optional preview heading. */
  label?: string;
  /** Label for the color picker section. Defaults to `'Color'`. */
  colorLabel?: string;
  /** Label for the icon picker section. Defaults to `'Ícono'`. */
  iconLabel?: string;
  /** Distributes swatches and icon buttons across the full width of the container. Defaults to `true`. */
  fullWidth?: boolean;
  /** Number of columns per row for the color picker when `fullWidth` is enabled. */
  colorColumns?: number;
  /** Number of columns per row for the icon picker when `fullWidth` is enabled. */
  iconColumns?: number;
  /**
   * Optional maximum height for the icon picker grid (enables vertical scrolling).
   * @deprecated Prefer compact non-scrolling grids inside modals and forms so all options are visible at a glance.
   */
  iconMaxHeight?: number;
  /** Maximum number of visible icons before collapsing behind a show more/less toggle. */
  maxVisibleIcons?: number;
  /** Custom labels for the collapsible icon toggle. */
  labels?: ColorIconPickerLabels;
  /** Disables interaction. */
  disabled?: boolean;
  /** Optional outer container style. */
  style?: StyleProp<ViewStyle>;
  /** Test identifier. */
  testID?: string;
}

const getIconKey = (item: IconOption) => item.value;

export function ColorIconPicker({
  icons,
  colors,
  value,
  defaultValue,
  onChange,
  label,
  colorLabel = 'Color',
  iconLabel = 'Ícono',
  fullWidth = true,
  colorColumns,
  iconColumns,
  iconMaxHeight,
  maxVisibleIcons,
  labels,
  disabled = false,
  style,
  testID,
}: ColorIconPickerProps) {
  const { theme } = useTheme();
  const [internalValue, setInternalValue] = useState<ColorIconValue>(() => ({
    color: defaultValue?.color ?? colors?.[0]?.value ?? 'primary',
    icon: defaultValue?.icon ?? icons[0]?.value ?? '',
  }));

  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;

  const selectedIconKeys = useMemo(
    () => (activeValue.icon ? [activeValue.icon] : []),
    [activeValue.icon],
  );

  const {
    visibleItems: visibleIcons,
    hiddenCount,
    isCollapsible,
    expanded,
    toggleExpanded,
  } = useCollapsibleSelection({
    items: icons,
    selectedKeys: selectedIconKeys,
    getKey: getIconKey,
    maxVisible: maxVisibleIcons,
  });

  const toggleHitSlop = getMinTouchHitSlop(32, 32, theme.metrics.minTouchTarget);
  const toggleLabel = expanded
    ? (labels?.showLess ?? 'Ver menos')
    : typeof labels?.showMore === 'function'
      ? labels.showMore(hiddenCount)
      : (labels?.showMore ?? `Ver más (+${hiddenCount})`);

  const activeColorMeta = useMemo(() => {
    const fallbackMap: Record<string, { color: string; contentColor: string }> = {
      primary: { color: theme.colors.primary, contentColor: theme.colors.primaryContent },
      secondary: { color: theme.colors.secondary, contentColor: theme.colors.secondaryContent },
      accent: { color: theme.colors.accent, contentColor: theme.colors.accentContent },
      neutral: { color: theme.colors.neutral, contentColor: theme.colors.neutralContent },
      info: { color: theme.colors.info, contentColor: theme.colors.infoContent },
      success: { color: theme.colors.success, contentColor: theme.colors.successContent },
      warning: { color: theme.colors.warning, contentColor: theme.colors.warningContent },
      error: { color: theme.colors.error, contentColor: theme.colors.errorContent },
    };
    const match = colors?.find((item) => item.value === activeValue.color);
    if (match) {
      return {
        color: match.color,
        contentColor: match.contentColor ?? theme.colors.base100,
      };
    }
    return (
      fallbackMap[activeValue.color] ?? {
        color: theme.colors.primary,
        contentColor: theme.colors.primaryContent,
      }
    );
  }, [activeValue.color, colors, theme.colors]);

  const activeIconOption = useMemo(
    () => icons.find((item) => item.value === activeValue.icon) ?? icons[0],
    [activeValue.icon, icons],
  );

  const updateValue = (next: ColorIconValue) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const previewNode = activeIconOption ? (
    typeof activeIconOption.icon === 'function' ? (
      activeIconOption.icon({ color: activeColorMeta.contentColor, size: 24 })
    ) : typeof activeIconOption.icon === 'string' ? (
      <Typography variant="h4" style={{ color: activeColorMeta.contentColor }}>
        {activeIconOption.icon}
      </Typography>
    ) : (
      activeIconOption.icon
    )
  ) : null;

  return (
    <View testID={testID} style={[styles.container, { gap: theme.spacing.md }, style]}>
      <View style={[styles.previewRow, { gap: theme.spacing.sm }]}>
        <View
          testID={testID ? `${testID}-preview` : undefined}
          accessibilityLabel={`Vista previa: ${activeIconOption?.label ?? 'ícono'}`}
          style={[
            styles.previewBadge,
            {
              backgroundColor: activeColorMeta.color,
              borderRadius: theme.radii.md,
            },
          ]}
        >
          {previewNode}
        </View>
        {label ? (
          <Typography variant="label" weight="bold" color="baseContent">
            {label}
          </Typography>
        ) : null}
      </View>

      <ColorPicker
        testID={testID ? `${testID}-color` : undefined}
        label={colorLabel}
        options={colors}
        value={activeValue.color}
        fullWidth={fullWidth}
        columns={colorColumns}
        disabled={disabled}
        onChange={(color) => updateValue({ ...activeValue, color })}
      />

      <IconPicker
        testID={testID ? `${testID}-icon` : undefined}
        label={iconLabel}
        options={visibleIcons}
        value={activeValue.icon}
        fullWidth={fullWidth}
        columns={iconColumns}
        maxHeight={iconMaxHeight}
        disabled={disabled}
        onChange={(icon) => updateValue({ ...activeValue, icon })}
      />

      {isCollapsible ? (
        <Pressable
          testID={testID ? `${testID}-icons-toggle` : undefined}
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
            {toggleLabel}
          </Typography>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  previewBadge: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleButton: {
    alignSelf: 'flex-start',
  },
});
