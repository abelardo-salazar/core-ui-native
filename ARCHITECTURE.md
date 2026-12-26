# Arquitectura — `@abelardo-salazar/core-ui-native`

## 1. Visión general

`@abelardo-salazar/core-ui-native` traslada la identidad visual y los contratos de accesibilidad de `@abelardo-salazar/core-ui-design-system` a aplicaciones móviles nativas (iOS y Android) con React Native y Expo SDK.

```mermaid
flowchart TD
    A["core-ui-design-system (src/tailwind.css)"] -->|Paridad exacta de tokens| B["packages/core-ui-native/src/tokens"]
    B --> C["CoreUIProvider (light / dark / themeOverride)"]
    C --> D["useTheme() & useThemedStyles()"]
    D --> E["Capa 0: Screen, Typography, Layout, VisuallyHidden"]
    E --> F["Capa 1: Controles y Formularios (Button, Input, Checkbox, Radio, Switch, OTP...)"]
    F --> G["Capa 2: Feedback, Superficies y Contenido (Card, ListItem, Avatar, Alert, Progress, Toast...)"]
    G --> H["Capa 3: Overlays, Navegación y Módulos Avanzados (BottomSheet, Select, Tabs, DatePicker, ./charts...)"]
    H --> I["apps/showcase (Expo)"]
```

## 2. Paridad de tokens

La fuente única de verdad visual es `projects/core-ui-design-system/src/tailwind.css`:

- **Colores semánticos (claro y oscuro):** `primary`, `secondary`, `accent`, `neutral` (con variantes `Focus` y `Content`), superficies `base100`..`base300` + `baseContent`, `overlay`, y feedback (`info`, `success`, `warning`, `error`, `errorContent`, `errorFocus`, `errorFocusContent`).
- **Elevación, capas y motion:** `shadows` (`none`, `sm`, `md`, `lg` con variantes light/dark), `zIndex` (`dropdown: 50`, `sticky: 100`, `modal: 200`, `toast: 300`) y `motion` (`fast: 150`, `normal: 300`).
- **Guardrail de bundle:** `scripts/verify-bundle-size.mjs` (ejecutado en `pnpm ci`, `ci.yml` y `release.yml`) verifica la presencia de los artefactos ESM/CJS/d.ts y el presupuesto de tamaño de `dist/` excluyendo sourcemaps.
- **Radios:** `box: 16` (`1rem`), `btn: 8` (`0.5rem`), `pill: 9999`.
- **Tipografía:** `Ubuntu` (`Ubuntu_400Regular`, `Ubuntu_500Medium`, `Ubuntu_700Bold`) con escala proporcional y soporte de escalado dinámico del sistema (`allowFontScaling`).

## 3. Motor de estilos y temas

- `StyleSheet.create` nativo + `CoreUIProvider` (cero dependencia de NativeWind/Tailwind).
- Resolución pura de esquema (`'system' | 'light' | 'dark'`) durante el render, sin `setState` síncrono en `useEffect`.
- Soporte de `themeOverride`, `lightThemeOverride` y `darkThemeOverride` mediante fusión inmutable (`mergeTheme`).

## 4. Accesibilidad móvil (WCAG 2.2 AA)

- Contraste verificado ≥ 4.5:1 en todos los pares `color` / `content` de ambos temas.
- Objetivos táctiles mínimos de `44×44 pt` (`theme.metrics.minTouchTarget`).
- Semántica nativa (`accessibilityRole="header"` en encabezados, `accessibilityElementsHidden` en separadores/espaciadores, `VisuallyHidden` para lectores de pantalla).
