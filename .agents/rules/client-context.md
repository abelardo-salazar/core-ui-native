# Contexto del Proyecto — Core UI Native (`core-ui-native`)

> Contexto y restricciones exclusivas de la librería `@abelardo-salazar/core-ui-native`. Las convenciones generales viven en `base-conventions.md` y en las _skills_ compartidas.

## Producto y objetivo

- **Qué construimos:** Librería pública npm (`@abelardo-salazar/core-ui-native`) en React Native + Expo SDK, hermana móvil (iOS y Android) de `@abelardo-salazar/core-ui-design-system`, más una app `showcase` en Expo para catálogo interactivo, pruebas en dispositivo y demos comerciales.
- **Fuente de verdad visual:** `../../projects/core-ui-design-system/src/tailwind.css` es la fuente única de verdad de los tokens de marca: claro (Navy `#302b6e`, Forest `#235e43`, Olive `#426020`), oscuro (Lavender `#b7b1ff`, Mint `#2dd287`, Lime `#9ed261`), feedback (`info`, `success`, `warning`, `error` con `-focus` y `-content`), radios (`box: 16`, `btn: 8`) y tipografía `Ubuntu`.

## Fuentes de verdad (orden de autoridad)

1. `ARCHITECTURE.md` — Arquitectura por capas, sistema de temas y estrategia de publicación.
2. `docs/CURRENT_STATE.md` y `HANDOFF.md` — Estado real construido y alcance del siguiente hito.

## Restricciones particulares de la librería

- **Motor de estilos:** `StyleSheet` nativo de React Native + `CoreUIProvider` con tokens semánticos tipados en TypeScript (claro/oscuro + override por marca de cliente). Cero dependencia de NativeWind/Tailwind en la librería.
- **Tipado y calidad:** TypeScript estricto (`strict: true`, cero `any`). `peerDependencies` limpias (`react`, `react-native`, `react-native-safe-area-context`, `react-native-reanimated`, `react-native-gesture-handler`, `lucide-react-native`, `react-native-svg`).
- **Accesibilidad móvil (WCAG 2.2 AA):** Contraste verificado ≥ 4.5:1 en pares `color`/`content`, objetivos táctiles ≥ 44×44 pt, `accessibilityRole`/`accessibilityState`/`accessibilityLabel`, soporte de escalado dinámico de fuente del sistema y estados 4+1.
- **Idioma:** Comentarios de código en inglés; `README.md`, `ARCHITECTURE.md`, `HANDOFF.md`, ADRs y texto visible de `apps/showcase` en español neutro (sin voseo).
- **Git:** Nunca commitear directo a `main`; usar ramas por tarea y Conventional Commits atómicos.
- **Verificación local (DoD):** `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test` y `pnpm build` con 0 errores.
