# Estado Actual (`CURRENT_STATE.md`)

- **Hito actual:** Hito 4 (Verificación Visual, Pulido y Preparación npm `0.1.0`) — completado localmente
- **Rama:** `feat/milestone-4-release-and-visual-qa`

## Qué está construido

- Onboarding completo a `agent-standards` (`.agents/skills.json`, `.agents/rules/client-context.md`, `.gitignore`).
- Monorepo `pnpm` con `packages/core-ui-native` y `apps/showcase` (Expo SDK + TypeScript estricto).
- Sistema de tokens con paridad exacta respecto a `core-ui-design-system/src/tailwind.css` y `CoreUIProvider` (light/dark/system + `themeOverride`).
- Primitivos Capa 0: `Screen`, `Typography`, `Layout` (`Stack`, `Row`, `Spacer`, `Divider`), `VisuallyHidden`.
- Controles y formularios Capa 1:
  - Acciones y selección básica: `Button`, `Chip`, `Toggle`, `ToggleGroup`, `ToggleGroupItem`, `QuantityStepper`.
  - Entradas de texto: `Input`, `Textarea`, `SearchBar`, `OTPInput`.
  - Selección y formularios: `Checkbox`, `CheckboxField`, `RadioGroup`, `RadioItem`, `Switch`, `SwitchField`, `SelectionField`.
- Feedback, superficies y contenido Capa 2:
  - Superficies y listas: `Card`, `ListItem`, `SectionHeader`, `ScrollRow`, `AspectRatio`, `Image`.
  - Identidad y estado: `Avatar`, `Badge`, `Alert`, `EmptyState`, `OfflineBanner`, `Timeline`.
  - Carga y progreso: `Skeleton`, `Progress`, `ProgressRing`, `Toast`, `ToastProvider`, `useToast`.
- Overlays, navegación y módulos avanzados Capa 3:
  - Overlays y modales: `BottomSheet`, `ActionSheet`, `Dialog`.
  - Selección avanzada: `Select` / `PickerField`, `Combobox`.
  - Navegación y acciones flotantes: `Tabs`, `TabPanel`, `TopAppBar`, `BottomTabBar`, `FAB`.
  - Módulos avanzados y subpath `./charts`: `Calendar`, `DatePicker`, `ImageUploader`, `BarChart`, `LineChart`, `DonutChart`.
- App `apps/showcase` interactiva con selector de tema, override de marca en vivo y demos interactivas de Capa 0 + Capa 1 + Capa 2 + Capa 3.
- Suite de pruebas (tema, contraste WCAG 2.2 AA, Capa 0, Capa 1, Capa 2 y Capa 3) y CI en GitHub Actions.
- Soporte Expo Web en `apps/showcase` y auditoría visual interactiva de Capas 0–3 en navegador.
- Gesto nativo drag-to-dismiss en `BottomSheet` (`PanResponder` + `Animated`) sin dependencias nativas obligatorias.
- Preparación completa para publicación npm (`0.1.0`): metadatos de paquete, `LICENSE`, `README.md`, `CHANGELOG.md`, Changesets, `npm pack --dry-run` validado y workflow `.github/workflows/release.yml`.
