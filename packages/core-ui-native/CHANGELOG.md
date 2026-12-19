# Changelog

## 0.2.0

### Correcciones críticas en dispositivo real (P0)

- **`ProgressRing`**: trazado continuo real del arco de 0 % a 100 % mediante semicírculos con bordes transparentes y compensación angular, sin dependencias obligatorias.
- **`ToastProvider`**: posicionamiento con `useSafeAreaInsets()` y nuevas props `offsetTop` y `offsetBottom` para evitar solapamientos con Notch/Dynamic Island o barras inferiores.
- **`Input` (`Textarea`, `SearchBar`)**: `placeholderTextColor` usa el nuevo token `baseContentMuted` (WCAG AA); se añaden `size?: 'sm' | 'md'` (manteniendo área táctil ≥ 44 pt) y `tabularNums?: boolean`.
- **`BottomSheet`**: integración de `KeyboardAvoidingView` junto a `keyboardShouldPersistTaps="handled"`.

### Nuevos componentes (P1)

- **`StatCard`**: tarjeta KPI con `label`, `value`, `delta`, `deltaTone`, `icon`, `size`, `tone` y `onPress`.
- **`SegmentedControl`**: selector exclusivo compacto con soporte `size?: 'sm' | 'md'` y `fullWidth`.
- **`Accordion`**: componente colapsable (`Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`) con modos `single` y `multiple`.
- **`NotificationBanner`**: banner in-app descartable con `action`, `tone` y `safeAreaTop`.
- **`StickyBottomBar`**: contenedor con safe-area y `offsetBottom` para barras persistentes.

### Paridad y ergonomía (P2)

- **`Screen`**: soporte de `onRefresh` / `refreshing` (`RefreshControl`) y `footer`.
- **`Typography`**: soporte de `tabularNums` (`fontVariant: ['tabular-nums']`).
- **Tokens**: nuevo token `baseContentMuted` verificado en `contrast.test.ts` (WCAG AA en light/dark).
- **`Select` / `Combobox`**: soporte de selección múltiple (`multiple?: boolean`).
- **`./charts` (`BarChart`, `LineChart`)**: soporte de `valueFormatter` y lectura clara del punto o barra seleccionada.

## 0.1.0

### Lanzamiento inicial

- **Capa 0 (Fundaciones):** `CoreUIProvider` (claro/oscuro/sistema + `themeOverride`, `lightThemeOverride`, `darkThemeOverride`), `Screen`, `Typography`, `Layout` (`Stack`, `Row`, `Spacer`, `Divider`) y `VisuallyHidden`.
- **Capa 1 (Controles y formularios):** `Button`, `Chip`, `Toggle`, `ToggleGroup`, `QuantityStepper`, `Input`, `Textarea`, `SearchBar`, `OTPInput`, `Checkbox`, `CheckboxField`, `RadioGroup`, `RadioItem`, `Switch`, `SwitchField` y `SelectionField`.
- **Capa 2 (Feedback, superficies y contenido):** `Card`, `ListItem`, `SectionHeader`, `ScrollRow`, `AspectRatio`, `Image`, `Avatar`, `Badge`, `Alert`, `EmptyState`, `OfflineBanner`, `Timeline`, `Skeleton`, `Progress`, `ProgressRing`, `Toast`, `ToastProvider` y `useToast`.
- **Capa 3 (Overlays, navegación y módulos avanzados):** `BottomSheet` (con gesto nativo drag-to-dismiss sin dependencias obligatorias), `ActionSheet`, `Dialog`, `Select`, `PickerField`, `Combobox`, `Tabs`, `TabPanel`, `TopAppBar`, `BottomTabBar`, `FAB`, `Calendar`, `DatePicker`, `ImageUploader` y subpath `@abelardo-salazar/core-ui-native/charts` (`BarChart`, `LineChart`, `DonutChart`).
