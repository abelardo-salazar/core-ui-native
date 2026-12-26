# `@abelardo-salazar/core-ui-native`

Sistema de diseño en React Native (Expo SDK) accesible y tipado, hermano móvil (iOS y Android) de `@abelardo-salazar/core-ui-design-system`.

## Estructura del monorepo (`pnpm` workspaces)

- `packages/core-ui-native`: librería publicable (`@abelardo-salazar/core-ui-native`) compilada en ESM + CJS + `.d.ts`.
- `apps/showcase`: aplicación Expo para catálogo interactivo, pruebas en dispositivo y demos comerciales.

## Instalación en un proyecto Expo / React Native

```bash
pnpm add @abelardo-salazar/core-ui-native react-native-safe-area-context
```

Opcionalmente (requerido conforme avancen las capas interactivas y de iconografía):

```bash
pnpm add react-native-reanimated react-native-gesture-handler lucide-react-native react-native-svg
```

## Uso rápido

```tsx
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CoreUIProvider, Screen, Stack, Typography } from '@abelardo-salazar/core-ui-native';

export default function App() {
  return (
    <SafeAreaProvider>
      <CoreUIProvider initialMode="system">
        <Screen scroll padding="lg">
          <Stack gap="md">
            <Typography variant="h1" color="primary">
              Hola Core UI Native
            </Typography>
            <Typography variant="body">
              Tokens semánticos, modo claro/oscuro y accesibilidad WCAG 2.2 AA.
            </Typography>
          </Stack>
        </Screen>
      </CoreUIProvider>
    </SafeAreaProvider>
  );
}
```

## Catálogo por capas

- **Capa 0 (implementada):** Tokens + `CoreUIProvider` (light/dark/override), `Screen`, `Typography`, `Layout` (`Stack`, `Row`, `Spacer`, `Divider`), `VisuallyHidden` y `apps/showcase`.
- **Capa 1 (implementada):** Controles y formularios (`Button`, `Chip`, `Toggle`, `ToggleGroup`, `SegmentedControl`, `QuantityStepper`, `Input`, `Textarea`, `SearchBar`, `OTPInput`, `Checkbox`, `CheckboxField`, `RadioGroup`, `RadioItem`, `Switch`, `SwitchField`, `SelectionField`).
- **Capa 2 (implementada):** Feedback, superficies y contenido (`Card`, `StatCard`, `Accordion`, `ListItem`, `SectionHeader`, `ScrollRow`, `AspectRatio`, `Image`, `Avatar`, `Badge`, `Alert`, `EmptyState`, `OfflineBanner`, `NotificationBanner`, `Timeline`, `Skeleton`, `Progress`, `ProgressRing`, `Toast`, `ToastProvider`, `useToast`).
- **Capa 3 (actual):** Overlays, navegación y módulos avanzados (`BottomSheet`, `ActionSheet`, `Dialog`, `ConfirmDialog`, `Select` / `PickerField`, `Combobox`, `Tabs`, `TabPanel`, `TopAppBar`, `BottomTabBar`, `StickyBottomBar`, `FAB`, `Calendar`, `DatePicker`, `ImageUploader`, `ColorIconPicker`, `TagChip`, `TagFilterBar`, `TagSelector`, `VisualRadioGroup`, `SectionCardHeader`, `SegmentedBar`, subpath `@abelardo-salazar/core-ui-native/charts` y subpath `@abelardo-salazar/core-ui-native/tour`).
- **Hooks:** `useReducedMotion`, `useCollapsibleSelection`.
- **Paridad Web ↔ Native:** ver [docs/PARITY-MATRIX.md](./docs/PARITY-MATRIX.md).

### Gráficas (`@abelardo-salazar/core-ui-native/charts`)

```tsx
import { BarChart, DonutChart, LineChart } from '@abelardo-salazar/core-ui-native/charts';
```

## Comandos de desarrollo

```bash
pnpm lint               # ESLint
pnpm format:check       # Prettier
pnpm typecheck          # TypeScript estricto en todo el workspace
pnpm test               # Jest + React Native Testing Library
pnpm build              # Compilación ESM/CJS/d.ts de la librería
pnpm verify:bundle-size # Verifica artefactos y presupuesto de tamaño de dist/
pnpm showcase           # Inicia Expo Dev Server para apps/showcase
```
