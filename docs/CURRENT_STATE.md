# Estado Actual (`CURRENT_STATE.md`)

- **Hito actual:** Hito 0 (Onboarding + Bootstrap + Capa 0)
- **Rama:** `feat/bootstrap-core-ui-native`

## Qué está construido

- Onboarding completo a `agent-standards` (`.agents/skills.json`, `.agents/rules/client-context.md`, `.gitignore`).
- Monorepo `pnpm` con `packages/core-ui-native` y `apps/showcase` (Expo SDK + TypeScript estricto).
- Sistema de tokens con paridad exacta respecto a `core-ui-design-system/src/tailwind.css` y `CoreUIProvider` (light/dark/system + `themeOverride`).
- Primitivos Capa 0: `Screen`, `Typography`, `Layout` (`Stack`, `Row`, `Spacer`, `Divider`), `VisuallyHidden`.
- App `apps/showcase` interactiva con selector de tema y toggle de override de marca en vivo.
- Suite de pruebas (tema, contraste WCAG 2.2 AA, componentes) y CI en GitHub Actions.
