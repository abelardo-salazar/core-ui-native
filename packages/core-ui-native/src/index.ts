// Tokens
export { palette, type PaletteColor } from './tokens/palette';
export {
  darkColors,
  darkTheme,
  lightColors,
  lightTheme,
  metrics,
  radii,
  spacing,
  typography,
  type ColorSchemeMode,
  type CoreUIColors,
  type CoreUIMetrics,
  type CoreUIRadii,
  type CoreUISpacing,
  type CoreUITheme,
  type CoreUIThemeOverride,
  type CoreUITypography,
  type DeepPartial,
  type ResolvedColorScheme,
  type SpacingToken,
  type TypographyStyleToken,
  type TypographyVariant,
} from './tokens/theme';

// Theme
export {
  CoreUIContext,
  CoreUIProvider,
  type CoreUIContextValue,
  type CoreUIProviderProps,
} from './theme/CoreUIProvider';
export { mergeTheme } from './theme/mergeTheme';
export { useTheme } from './theme/useTheme';
export { useThemedStyles } from './theme/useThemedStyles';

// Capa 0 Primitives
export { Screen, type ScreenProps } from './components/Screen';
export { Typography, type TypographyProps, type TypographyWeight } from './components/Typography';
export {
  Divider,
  Row,
  Spacer,
  Stack,
  type DividerProps,
  type RowProps,
  type SpacerProps,
  type StackProps,
} from './components/Layout';
export { VisuallyHidden, type VisuallyHiddenProps } from './components/VisuallyHidden';

// Capa 1: Actions & Basic Selection
export { Button, type ButtonProps, type ButtonSize, type ButtonVariant } from './components/Button';
export { Chip, type ChipProps, type ChipVariant } from './components/Chip';
export {
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  type ToggleGroupItemProps,
  type ToggleGroupMultipleProps,
  type ToggleGroupProps,
  type ToggleGroupSingleProps,
  type ToggleProps,
  type ToggleSize,
  type ToggleVariant,
} from './components/Toggle';
export { QuantityStepper, type QuantityStepperProps } from './components/QuantityStepper';

// Capa 1: Text Inputs
export { Input, type InputProps, type InputStatus } from './components/Input';
export { Textarea, type TextareaProps } from './components/Textarea';
export { SearchBar, type SearchBarProps } from './components/SearchBar';
export { OTPInput, type OTPInputProps } from './components/OTPInput';

// Capa 1: Selection & Form Controls
export {
  Checkbox,
  CheckboxField,
  type CheckboxFieldProps,
  type CheckboxProps,
} from './components/Checkbox';
export {
  RadioGroup,
  RadioItem,
  type RadioGroupProps,
  type RadioItemProps,
} from './components/RadioGroup';
export { Switch, SwitchField, type SwitchFieldProps, type SwitchProps } from './components/Switch';
export { SelectionField, type SelectionFieldProps } from './components/SelectionField';

// Capa 2: Surfaces & Lists
export { Card, type CardProps, type CardVariant } from './components/Card';
export { ListItem, type ListItemProps } from './components/ListItem';
export { SectionHeader, type SectionHeaderProps } from './components/SectionHeader';
export { ScrollRow, type ScrollRowProps } from './components/ScrollRow';
export { AspectRatio, type AspectRatioProps } from './components/AspectRatio';
export { Image, type ImageContentFit, type ImageProps } from './components/Image';
