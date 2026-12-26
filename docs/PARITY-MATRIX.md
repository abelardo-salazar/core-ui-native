# Matriz de paridad Web ↔ Native

Comparativa entre `@abelardo-salazar/core-ui-native` (**Native**, `v0.5.1`) y `@abelardo-salazar/core-ui-design-system` (**Web**, `v0.19.2`).

## 1. Convenciones de plataforma

| Aspecto         | Native (`core-ui-native`)                                                                                                                        | Web (`core-ui-design-system`)                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Estilos         | `style` (`StyleSheet` + `useTheme()`)                                                                                                            | `className` (Tailwind CSS v4 + CSS vars)                           |
| Acción primaria | `onPress`                                                                                                                                        | `onClick`                                                          |
| Estado de carga | `loading`                                                                                                                                        | `loading` (`Button` mantiene `isLoading` deprecado hasta `v1.0.0`) |
| Accesibilidad   | `accessibilityRole`, `accessibilityLabel`, `accessibilityState`, `accessibilityElementsHidden`, `importantForAccessibility`, hit areas `>= 44pt` | HTML semántico, ARIA, `focus-visible`, axe-core en CI              |
| Distribución    | Dual ESM/CJS (`tsup`)                                                                                                                            | ESM-only (`preserveModules: true` para RSC)                        |
| Tokens          | `palette`, `lightColors`/`darkColors` (`overlay`), `radii`, `spacing`, `typography`, `shadows`, `zIndex`, `motion`, `metrics`                    | CSS custom properties en `src/tailwind.css` + `src/tokens.json`    |

## 2. Componentes compartidos / alineados

`Accordion`, `Alert`, `AspectRatio`, `Avatar`, `Badge`, `Card`, `Checkbox`, `ChecklistCard`, `Chip`, `ColorIconPicker`, `Combobox`, `ConfirmDialog`, `ContextualHelp`, `CopyButton`, `DatePicker`, `Dialog`, `EmptyState`, `FilterBar`, `IconBadge`, `Image`, `ImageUploader`, `Input`, `Layout`, `ListItem`, `NumberInput`, `OfflineBanner`, `Popover`, `Progress`, `ProgressRing`, `QuantityStepper`, `RadioGroup`, `ScrollRow`, `SearchBar`, `SectionCardHeader`, `SegmentedBar`, `SegmentedControl`, `Select`, `Skeleton`, `Slider`, `SpotlightTour` (`./tour`), `StatCard`, `StateBoundary`, `Stepper`, `Switch`, `Table`, `Tabs`, `TagChip`, `TagFilterBar`, `TagSelector`, `Textarea`, `Timeline`, `Toast`, `Toggle`, `Typography`, `VisualRadioGroup`, `VisuallyHidden`.

## 3. Candidatos a alineación

| Native                        | Web                                 | Recomendación                                                                      |
| ----------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------- |
| `NotificationBanner`          | `Banner`                            | Alinear naming o documentar alias; mismo propósito de aviso persistente.           |
| `SelectionField`              | `CheckboxField` / `SwitchField`     | Evaluar mantener wrappers explícitos en Web y prop `variant` o wrappers en Native. |
| `BottomSheet` / `ActionSheet` | `Sheet`                             | En Native es idiomático diferenciar `BottomSheet` y `ActionSheet`.                 |
| `TopAppBar` / `BottomTabBar`  | `NavigationBar`                     | Respetar convenciones nativas de navegación móvil en Native.                       |
| `SectionHeader`               | `PageHeader`                        | Alinear props de título/descripción/acciones donde aplique.                        |
| `OTPInput`                    | —                                   | Candidato a incorporar en Web si algún consumidor lo requiere.                     |
| —                             | `DateRangePicker`, `QuickDateInput` | Candidatos a incorporar en Native cuando se requiera selección de rangos en móvil. |

## 4. Divergencias intencionales por plataforma

- **Solo Native:** `ActionSheet`, `BottomSheet`, `BottomTabBar`, `DocumentPicker`, `FAB`, `Screen`, `StickyBottomBar`, `TopAppBar`.
- **Solo Web:** `AppShell`, `Breadcrumb`, `Calendar`, `Chart` (`./charts`), `ColorPicker`, `DataTable`, `DropdownMenu`, `FileInput`, `FormField`, `IconPicker`, `Kbd`, `Pagination`, `ToggleGroup`, `Tooltip`.
