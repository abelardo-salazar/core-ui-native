# Handoff — Siguiente Hito (Hito 4: Publicación npm, Verificación Visual y Pulido)

## Alcance del siguiente hito

1. **Verificación visual en dispositivo/Expo (`apps/showcase`):**
   - Probar el catálogo completo (Capas 0, 1, 2 y 3) en iOS, Android y Web.
   - Validar comportamiento de teclado, áreas seguras (`SafeAreaProvider`), contraste en modo claro/oscuro y override de marca de cliente.
2. **Publicación de `@abelardo-salazar/core-ui-native` en npm:**
   - Revisar `package.json` (`files`, `exports`, `peerDependencies`, `publishConfig`).
   - Configurar `changeset` o flujo de release semántico y publicar `0.1.0`.
3. **Mejoras opcionales de interacción:**
   - Gestos de arrastre en `BottomSheet` con `react-native-gesture-handler` + `react-native-reanimated` (manteniendo fallback sin dependencias nativas obligatorias).

## Skills sugeridas por fase

- Auditoría visual y accesibilidad táctil: `a11y-wcag-audit`
- Cierre y release: `milestone-ship-and-pr`
