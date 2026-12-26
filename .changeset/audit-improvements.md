---
'@abelardo-salazar/core-ui-native': minor
---

Audit improvements:

- Added semantic `shadows` (`none`, `sm`, `md`, `lg`), `zIndex`, `motion`, and `colors.overlay` theme tokens with deep merge support in `mergeTheme`.
- Replaced hardcoded `shadowColor`/`rgba`/`zIndex` values with theme tokens in `Card`, `FAB`, `Popover`, `StickyBottomBar`, `Toast`, `ToastProvider`, `BottomSheet`, and `Dialog`.
- Improved iOS/Android screen-reader accessibility (`importantForAccessibility` + `accessibilityElementsHidden`) in `Button`, `FAB`, and `OTPInput`.
- Added `scripts/verify-bundle-size.mjs` guardrail and wired it into `pnpm ci`, `ci.yml`, and `release.yml`.
- Added `.gitattributes` (LF line endings), suppressed React 19 `react-test-renderer` deprecation noise in Jest setup, fixed the `Button` Quick Start snippet in `README.md`, and added `docs/PARITY-MATRIX.md`.
