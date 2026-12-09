# ADR-001: Stack base y motor de estilos para `core-ui-native`

- **Estado:** Aceptado
- **Fecha:** 2026-12-09

## Contexto

Se requiere construir `@abelardo-salazar/core-ui-native`, una librería de componentes React Native (iOS y Android) con paridad visual respecto a `@abelardo-salazar/core-ui-design-system` y capacidad de personalización por marca de cliente en propuestas comerciales.

## Decisión

1. **Monorepo con `pnpm` workspaces:** `packages/core-ui-native` (librería) + `apps/showcase` (Expo SDK).
2. **Motor de estilos:** `StyleSheet` nativo de React Native + `CoreUIProvider` con tokens semánticos tipados en TypeScript (`lightTheme`, `darkTheme` y `themeOverride`).
3. **Empaquetado:** `tsup` generando ESM, CJS y declaraciones `.d.ts` con `peerDependencies` externas.
4. **Pruebas:** Jest + `@testing-library/react-native` con validación automatizada de contraste WCAG 2.2 AA.

## Alternativas evaluadas

- **NativeWind / Tailwind:** Descartado para evitar acoplamiento de configuración Babel/Metro en proyectos consumidores y mantener cero dependencias de runtime CSS.
- **Tamagui / Unistyles:** Descartado por complejidad de compilación nativa frente a la simplicidad y portabilidad de `StyleSheet` + `CoreUIProvider`.

## Consecuencias

- Cero configuración extra de estilos en apps consumidoras.
- Tipado estricto de tokens y overrides en tiempo de compilación.
- Fácil integración con `react-native-reanimated` en capas posteriores.
