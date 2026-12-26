// Tokens
export { palette, type PaletteColor } from './tokens/palette';
export {
  darkColors,
  darkShadows,
  darkTheme,
  lightColors,
  lightShadows,
  lightTheme,
  metrics,
  motion,
  radii,
  spacing,
  typography,
  zIndex,
  type ColorSchemeMode,
  type CoreUIColors,
  type CoreUIMetrics,
  type CoreUIMotion,
  type CoreUIRadii,
  type CoreUIShadows,
  type CoreUIShadowToken,
  type CoreUISpacing,
  type CoreUITheme,
  type CoreUIThemeOverride,
  type CoreUITypography,
  type CoreUIZIndex,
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

// Hooks
export { useReducedMotion } from './hooks/useReducedMotion';
export {
  useCollapsibleSelection,
  type UseCollapsibleSelectionOptions,
  type UseCollapsibleSelectionResult,
} from './hooks/useCollapsibleSelection';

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
export {
  SegmentedControl,
  type SegmentedControlOption,
  type SegmentedControlProps,
  type SegmentedControlSize,
  type SegmentedControlTone,
} from './components/SegmentedControl';
export { QuantityStepper, type QuantityStepperProps } from './components/QuantityStepper';
export { Slider, type SliderProps, type SliderTone } from './components/Slider';

// Capa 1: Text Inputs
export { Input, type InputProps, type InputSize, type InputStatus } from './components/Input';
export { NumberInput, type NumberInputProps } from './components/NumberInput';
export {
  CurrencyInput,
  evaluateArithmeticExpression,
  type ArithmeticParseError,
  type ArithmeticParseResult,
  type CurrencyCalculatorLabels,
  type CurrencyCalculatorReference,
  type CurrencyInputProps,
} from './components/CurrencyInput';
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
export {
  EntityPicker,
  VisualMultiSelectGroup,
  VisualRadioGroup,
  type EntityPickerOption,
  type EntityPickerProps,
  type VisualMultiSelectGroupProps,
  type VisualRadioGroupMode,
  type VisualRadioGroupMultipleProps,
  type VisualRadioGroupProps,
  type VisualRadioGroupSingleDeselectProps,
  type VisualRadioGroupSingleProps,
  type VisualRadioOption,
  type VisualRadioVariant,
} from './components/VisualRadioGroup';
export { Switch, SwitchField, type SwitchFieldProps, type SwitchProps } from './components/Switch';
export { SelectionField, type SelectionFieldProps } from './components/SelectionField';

// Capa 2: Surfaces & Lists
export { Card, type CardProps, type CardVariant } from './components/Card';
export { ListItem, type ListItemProps } from './components/ListItem';
export {
  SectionHeader,
  type SectionHeaderAction,
  type SectionHeaderActionLayout,
  type SectionHeaderProps,
} from './components/SectionHeader';
export {
  SectionCardHeader,
  type SectionCardHeaderActionsLayout,
  type SectionCardHeaderProps,
} from './components/SectionCardHeader';
export { ScrollRow, type ScrollRowProps } from './components/ScrollRow';
export { AspectRatio, type AspectRatioProps } from './components/AspectRatio';
export { Image, type ImageContentFit, type ImageProps } from './components/Image';
export {
  StatCard,
  SummaryStatCard,
  type StatCardDeltaTone,
  type StatCardProps,
  type StatCardSize,
  type StatCardTone,
  type SummaryStatCardProps,
} from './components/StatCard';
export {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  type AccordionContentProps,
  type AccordionItemProps,
  type AccordionMultipleProps,
  type AccordionProps,
  type AccordionSingleProps,
  type AccordionTriggerProps,
} from './components/Accordion';

// Capa 2: Identity & Status
export {
  Avatar,
  type AvatarProps,
  type AvatarSize,
  type AvatarStatus,
  type AvatarTone,
} from './components/Avatar';
export {
  Badge,
  type BadgeProps,
  type BadgeSize,
  type BadgeTone,
  type BadgeVariant,
} from './components/Badge';
export {
  IconBadge,
  type IconBadgeProps,
  type IconBadgeShape,
  type IconBadgeSize,
  type IconBadgeTone,
  type IconBadgeVariant,
} from './components/IconBadge';
export { Alert, type AlertProps, type AlertTone, type AlertVariant } from './components/Alert';
export { EmptyState, type EmptyStateProps } from './components/EmptyState';
export {
  NotificationBanner,
  NotificationBanner as Banner,
  type NotificationBannerAction,
  type NotificationBannerProps,
  type NotificationBannerProps as BannerProps,
  type NotificationBannerTone,
} from './components/NotificationBanner';
export {
  OfflineBanner,
  type OfflineBannerProps,
  type OfflineBannerTone,
} from './components/OfflineBanner';
export {
  Timeline,
  type TimelineItemData,
  type TimelineItemStatus,
  type TimelineProps,
} from './components/Timeline';

// Capa 2: Loading & Feedback
export { Skeleton, type SkeletonProps, type SkeletonVariant } from './components/Skeleton';
export {
  Progress,
  type ProgressProps,
  type ProgressSize,
  type ProgressTone,
} from './components/Progress';
export {
  ProgressRing,
  type ProgressRingProps,
  type ProgressRingTone,
} from './components/ProgressRing';
export {
  Toast,
  ToastProvider,
  useToast,
  type ToastContextValue,
  type ToastOptions,
  type ToastPlacement,
  type ToastProps,
  type ToastProviderProps,
  type ToastRecord,
  type ToastTone,
} from './components/Toast';

// Capa 3: Overlays & Modals
export { BottomSheet, type BottomSheetProps } from './components/BottomSheet';
export {
  ActionSheet,
  type ActionSheetOption,
  type ActionSheetProps,
} from './components/ActionSheet';
export {
  Dialog,
  type DialogAction,
  type DialogPresentation,
  type DialogProps,
  type DialogTone,
} from './components/Dialog';
export {
  ConfirmDialog,
  type ConfirmDialogProps,
  type ConfirmDialogSecondaryAction,
  type ConfirmDialogTone,
} from './components/ConfirmDialog';

// Capa 3: Advanced Selection
export {
  PickerField,
  Select,
  type PickerFieldProps,
  type SelectMultipleProps,
  type SelectOption,
  type SelectProps,
  type SelectSingleProps,
} from './components/Select';
export {
  Combobox,
  type ComboboxMultipleProps,
  type ComboboxOption,
  type ComboboxProps,
  type ComboboxSingleProps,
} from './components/Combobox';

// Capa 3: Navigation & Floating Actions
export {
  SegmentedTabs,
  TabPanel,
  Tabs,
  type SegmentedTabsProps,
  type TabItem,
  type TabPanelProps,
  type TabsProps,
  type TabsVariant,
} from './components/Tabs';
export { TopAppBar, type TopAppBarProps } from './components/TopAppBar';
export {
  BottomTabBar,
  type BottomTabBarBadgeTone,
  type BottomTabBarItem,
  type BottomTabBarProps,
} from './components/BottomTabBar';
export { StickyBottomBar, type StickyBottomBarProps } from './components/StickyBottomBar';
export { FAB, type FABPosition, type FABProps, type FABSize, type FABTone } from './components/FAB';

// Capa 3: Advanced Modules
export {
  Calendar,
  DEFAULT_QUICK_DATE_PRESETS,
  DatePicker,
  DateRangePicker,
  QuickDateInput,
  type CalendarProps,
  type DatePickerProps,
  type DateRangePickerProps,
  type DateRangePreset,
  type DateRangeValue,
  type QuickDateInputProps,
  type QuickDatePreset,
} from './components/DatePicker';
export {
  ImageUploader,
  type ImageUploaderItem,
  type ImageUploaderItemStatus,
  type ImageUploaderProps,
} from './components/ImageUploader';
export {
  DocumentPicker,
  FileInput,
  formatFileSize,
  type DocumentItem,
  type DocumentItemStatus,
  type DocumentPickerProps,
  type FileInputProps,
} from './components/DocumentPicker';
export {
  Popover,
  Tooltip,
  type PopoverPlacement,
  type PopoverProps,
  type TooltipProps,
} from './components/Popover';
export {
  Stepper,
  Wizard,
  type StepItem,
  type StepStatus,
  type StepperOrientation,
  type StepperProps,
  type WizardProps,
  type WizardStep,
} from './components/Stepper';
export {
  ColorIconPicker,
  ColorPicker,
  IconPicker,
  type ColorIconPickerLabels,
  type ColorIconPickerProps,
  type ColorIconValue,
  type ColorPickerProps,
  type ColorSwatchOption,
  type IconOption,
  type IconPickerProps,
} from './components/ColorIconPicker';
export {
  DataTable,
  Table,
  type DataTableProps,
  type TableColumn,
  type TableColumnAlign,
  type TableProps,
} from './components/Table';

// Lote 3 (P2): Contextual Help, Onboarding & Guided Tour
export { ContextualHelp, type ContextualHelpProps } from './components/ContextualHelp';
export {
  ChecklistCard,
  OnboardingChecklist,
  type ChecklistCardProps,
  type ChecklistStep,
  type OnboardingChecklistProps,
} from './components/ChecklistCard';
export {
  Coachmark,
  SpotlightTour,
  type CoachmarkProps,
  type SpotlightPlacement,
  type SpotlightStep,
  type SpotlightTargetRect,
  type SpotlightTourLabels,
  type SpotlightTourProps,
} from './components/SpotlightTour';

// Financial & Productivity Patterns (P0 / P1)
export {
  StateBoundary,
  type StateBoundaryProps,
  type StateBoundaryStatus,
} from './components/StateBoundary';
export {
  SegmentedBar,
  SegmentedProgressBar,
  StackedProgress,
  type SegmentedBarProps,
  type SegmentedBarSegment,
  type SegmentedBarSize,
  type SegmentedBarTone,
  type SegmentedProgressBarProps,
  type SegmentedProgressBarSegment,
  type SegmentedProgressBarSize,
  type SegmentedProgressBarTone,
  type StackedProgressProps,
  type StackedProgressSegment,
} from './components/SegmentedBar';
export { FilterBar, type FilterBarProps, type FilterOption } from './components/FilterBar';
export { TagChip, type TagChipProps, type TagOption } from './components/TagChip';
export { TagFilterBar, type TagFilterBarProps } from './components/TagFilterBar';
export { TagSelector, type TagSelectorProps } from './components/TagSelector';
export { CopyButton, type CopyButtonProps } from './components/CopyButton';
