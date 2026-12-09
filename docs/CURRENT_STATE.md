# Estado Actual (`CURRENT_STATE.md`)

- **Hito actual:** Hito 1 (Capa 1 — Controles y Formularios)
- **Rama:** `feat/layer-1-controls-and-forms`

## Qué está construido

- Onboarding completo a `agent-standards` (`.agents/skills.json`, `.agents/rules/client-context.md`, `.gitignore`).
- Monorepo `pnpm` con `packages/core-ui-native` y `apps/showcase` (Expo SDK + TypeScript estricto).
- Sistema de tokens con paridad exacta respecto a `core-ui-design-system/src/tailwind.css` y `CoreUIProvider` (light/dark/system + `themeOverride`).
- Primitivos Capa 0: `Screen`, `Typography`, `Layout` (`Stack`, `Row`, `Spacer`, `Divider`), `VisuallyHidden`.
- Controles y formularios Capa 1:
  - Acciones y selección básica: `Button`, `Chip`, `Toggle`, `ToggleGroup`, `ToggleGroupItem`, `QuantityStepper`.
  - Entradas de texto: `Input`, `Textarea`, `SearchBar`, `OTPInput`.
  - Selección y formularios: `Checkbox`, `CheckboxField`, `RadioGroup`, `RadioItem`, `Switch`, `SwitchField`, `SelectionField`.
- App `apps/showcase` interactiva con selector de tema, override de marca en vivo y demos interactivas de Capa 0 + Capa 1 (incluyendo formulario con estados 4+1).
- Suite de pruebas (tema, contraste WCAG 2.2 AA, Capa 0, acciones, entradas de texto y selección/formularios) y CI en GitHub Actions.
