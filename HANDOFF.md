# Handoff — Cierre de Hito 4 y Publicación `0.1.0`

## Estado al cierre del Hito 4

- **Verificación visual en Expo Web (`apps/showcase`):** Completada sobre Capas 0–3 en modo claro, oscuro y override de marca; corregido el anidamiento de `<button>` en `Chip`.
- **Pulido de `BottomSheet`:** Agregado gesto nativo drag-to-dismiss con `PanResponder` + `Animated` (`enableDragToDismiss`, `dragDismissThreshold`), manteniendo `react-native-gesture-handler` y `react-native-reanimated` como opcionales.
- **Empaquetado npm (`0.1.0`):** Validado con `pnpm release:check` (`npm pack --dry-run`, 17 archivos, `221.4 kB`), `LICENSE`, `README.md`, `CHANGELOG.md`, Changesets y `.github/workflows/release.yml`.

## Próximos pasos (requieren confirmación del usuario)

1. `git push` de la rama de trabajo y apertura de PR hacia `main`.
2. Configurar `NPM_TOKEN` en GitHub Secrets si se desea publicar vía `.github/workflows/release.yml`, o ejecutar `pnpm --filter @abelardo-salazar/core-ui-native publish` localmente tras el merge a `main`.
3. Verificación en dispositivo físico iOS/Android con Expo Go o Development Build.
