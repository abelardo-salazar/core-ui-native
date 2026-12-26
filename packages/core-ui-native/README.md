# `@abelardo-salazar/core-ui-native`

Sistema de diseño en React Native (Expo SDK) accesible y tipado, hermano móvil (iOS, Android y Web) de `@abelardo-salazar/core-ui-design-system`.

## Instalación

```bash
pnpm add @abelardo-salazar/core-ui-native react-native-safe-area-context
```

Dependencias opcionales según los módulos que utilices:

```bash
pnpm add lucide-react-native react-native-svg react-native-reanimated react-native-gesture-handler
```

## Uso rápido

```tsx
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  CoreUIProvider,
  Screen,
  Stack,
  Typography,
  Button,
} from '@abelardo-salazar/core-ui-native';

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
            <Button onPress={() => {}}>Continuar</Button>
          </Stack>
        </Screen>
      </CoreUIProvider>
    </SafeAreaProvider>
  );
}
```

### Override de marca

```tsx
<CoreUIProvider
  initialMode="system"
  lightThemeOverride={{ colors: { primary: '#0f766e', secondary: '#b45309' } }}
  darkThemeOverride={{ colors: { primary: '#2dd4bf', secondary: '#fbbf24' } }}
>
  {children}
</CoreUIProvider>
```

## Catálogo incluido

- **Capa 0 — Fundaciones:** `CoreUIProvider`, `Screen`, `Typography`, `Stack`, `Row`, `Spacer`, `Divider`, `VisuallyHidden`.
- **Capa 1 — Controles y formularios:** `Button`, `Chip`, `Toggle`, `ToggleGroup`, `QuantityStepper`, `Input`, `Textarea`, `SearchBar`, `OTPInput`, `Checkbox`, `CheckboxField`, `RadioGroup`, `RadioItem`, `Switch`, `SwitchField`, `SelectionField`.
- **Capa 2 — Feedback, superficies y contenido:** `Card`, `ListItem`, `SectionHeader`, `ScrollRow`, `AspectRatio`, `Image`, `Avatar`, `Badge`, `Alert`, `EmptyState`, `OfflineBanner`, `Timeline`, `Skeleton`, `Progress`, `ProgressRing`, `Toast`, `ToastProvider`, `useToast`.
- **Capa 3 — Overlays, navegación y módulos avanzados:** `BottomSheet` (con drag-to-dismiss nativo), `ActionSheet`, `Dialog`, `Select`, `PickerField`, `Combobox`, `Tabs`, `TabPanel`, `TopAppBar`, `BottomTabBar`, `FAB`, `Calendar`, `DatePicker`, `ImageUploader`.
- **Gráficas (`@abelardo-salazar/core-ui-native/charts`):** `BarChart`, `LineChart`, `DonutChart`.
- **Tour guiado (`@abelardo-salazar/core-ui-native/tour`):** `SpotlightTour`.
- **Hooks:** `useReducedMotion`, `useCollapsibleSelection`.
- **Tokens:** `palette`, `lightColors`, `darkColors` (incluye `overlay`), `radii`, `spacing`, `typography`, `lightShadows`, `darkShadows`, `zIndex`, `motion`, `metrics`.

## Licencia

MIT © Abelardo Salazar
