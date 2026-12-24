# Changelog

## 0.5.0

### Nuevos componentes

- **`SegmentedTabs`**: wrapper full-width sobre `Tabs` (`variant="pill"`, `scrollable={false}`) con distribución equitativa `flex: 1` y objetivos táctiles >= 44pt.
- **`SummaryStatCard`**: tarjeta compacta de total destacado con números tabulares (`tabularNums`), ícono opcional, tono semántico y accesibilidad completa.

### Mejoras de UX/UI, ergonomía táctil y accesibilidad

- **`Dialog` / `BottomSheet`**: soporte de presentación adaptativa `presentation="bottom-sheet"` en `Dialog` con `KeyboardAvoidingView`, safe-area inferior, bordes superiores redondeados, handle opcional y footer sticky (`testID-footer`); `BottomSheet` añade `testID-footer` y usa `baseContentMuted` en subtítulo.
- **`DatePicker` / `QuickDateInput` / `Calendar` / `SelectionField`**: contraste consistente en light/dark con `baseContentMuted` en placeholder, chevron y cabeceras de días de semana, alineación limpia del ícono y pills de fecha rápida con `minHeight >= 44pt`.
- **Contraste WCAG AA en textos secundarios**: reemplazo de opacidades bajas en textos secundarios/helper/descripciones por `baseContentMuted` en `FieldContainer`, `SelectionField`, `Dialog`, `BottomSheet`, `Calendar`, `SectionHeader` y `ActionSheet`.
- **`SegmentedControl`**: soporte de tonos semánticos (`primary`, `success`, `error`) a nivel global y por opción, además de `icon` como función de renderizado con color contrastante automático.
- **`ColorPicker` / `IconPicker` / `ColorIconPicker`**: `fullWidth` ahora es `true` por defecto para grillas uniformes sin scroll vertical anidado; `maxHeight` / `iconMaxHeight` quedan marcados como `@deprecated`.
- **`SectionHeader`**: soporte de `actionLayout="stacked"` (CTA full-width) y `actions` compactas de ícono con objetivos táctiles >= 44pt.

## 0.4.0

### Nuevos componentes

- **`QuickDateInput`**: nuevo componente selector rápido de fecha con presets configurables (`QuickDatePreset`), integración con calendario y pruebas unitarias (#4).
- **`VisualRadioGroup`**: nuevo componente de selección exclusiva con opciones visuales enriquecidas, pruebas unitarias y sección en el showcase (#3).

### Mejoras

- **`ColorPicker` / `IconPicker` / `ColorIconPicker`**: soporte para `fullWidth`, `columns` y `maxHeight` (#2).

### CI y calidad

- Endurecimiento del pipeline de GitHub Actions, nuevo script `pnpm ci` y correcciones de lint, typecheck y pruebas.

## 0.3.0

### Nuevos componentes (Lote 2 — P1)

- **`DateRangePicker`**: selector de rango de fechas sobre `Calendar` con presets configurables (`DateRangePreset`, `DateRangeValue`).
- **`DocumentPicker` / `FileInput`**: selector y lista de documentos con estados de carga, validación y utilidad `formatFileSize`.
- **`Popover` / `Tooltip`**: superficie flotante posicionada (`PopoverPlacement`) y tooltip accesible.
- **`Stepper` / `Wizard`**: indicador de pasos (`horizontal` / `vertical`) y flujo guiado multipaso con navegación.
- **`ColorPicker` / `IconPicker` / `ColorIconPicker`**: selectores de color, ícono y combinación color + ícono.
- **`Table` / `DataTable`**: tabla tipada con alineación de columnas, ordenamiento y soporte táctil.

### Ayuda contextual, onboarding y tours (Lote 3 — P2)

- **`ContextualHelp`**: popover de ayuda contextual anclado a disparadores accesibles.
- **`ChecklistCard` / `OnboardingChecklist`**: tarjeta de progreso y lista de pasos de onboarding.
- **`SpotlightTour` / `Coachmark`**: recorrido guiado con recorte visual y subpath dedicado `@abelardo-salazar/core-ui-native/tour`.

### Patrones financieros y de productividad

- **`CurrencyInput` (`enableCalculator`)**: calculadora aritmética opcional en `BottomSheet` con parser recursivo puro (`evaluateArithmeticExpression`), vista previa en vivo (`accessibilityLiveRegion="polite"`), teclado 4×5 y chips de `calculatorReferences`.
- **`StateBoundary`**: wrapper para estados `ready`, `loading`, `empty`, `error` y `offline` componiendo `Skeleton`, `EmptyState`, `Alert` y `OfflineBanner`.
- **`SegmentedBar` (`StackedProgress`)**: barra horizontal multi-segmento con tonos del tema y leyenda/porcentajes opcionales.
- **`FilterBar`**: barra de filtros móvil con `SearchBar`, `ScrollRow` de `Chip`s y acción de limpiar filtros.
- **`CopyButton`**: botón con feedback transitorio (`Copiado` + ícono `✓`) y callback `onCopy` sin dependencias nativas nuevas.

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
