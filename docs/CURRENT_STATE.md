# Estado Actual (`CURRENT_STATE.md`)

- **Hito actual:** Hito 2 (Capa 2 — Feedback, Superficies y Contenido)
- **Rama:** `feat/layer-2-feedback-surfaces-and-content`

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
- App `apps/showcase` interactiva con selector de tema, override de marca en vivo y demos interactivas de Capa 0 + Capa 1 + Capa 2.
- Suite de pruebas (tema, contraste WCAG 2.2 AA, Capa 0, Capa 1 y Capa 2) y CI en GitHub Actions.
