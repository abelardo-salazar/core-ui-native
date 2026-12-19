import type { CoreUITheme, CoreUIThemeOverride } from '../tokens/theme';

/**
 * Purely merges a base `CoreUITheme` with an optional `CoreUIThemeOverride`
 * without mutating the base objects.
 */
export function mergeTheme(base: CoreUITheme, override?: CoreUIThemeOverride): CoreUITheme {
  if (!override) {
    return base;
  }

  return {
    scheme: base.scheme,
    colors: override.colors ? { ...base.colors, ...override.colors } : base.colors,
    radii: override.radii ? { ...base.radii, ...override.radii } : base.radii,
    spacing: override.spacing ? { ...base.spacing, ...override.spacing } : base.spacing,
    metrics: override.metrics ? { ...base.metrics, ...override.metrics } : base.metrics,
    typography: override.typography
      ? {
          fontFamily: override.typography.fontFamily
            ? { ...base.typography.fontFamily, ...override.typography.fontFamily }
            : base.typography.fontFamily,
          scale: override.typography.scale
            ? {
                display: { ...base.typography.scale.display, ...override.typography.scale.display },
                h1: { ...base.typography.scale.h1, ...override.typography.scale.h1 },
                h2: { ...base.typography.scale.h2, ...override.typography.scale.h2 },
                h3: { ...base.typography.scale.h3, ...override.typography.scale.h3 },
                h4: { ...base.typography.scale.h4, ...override.typography.scale.h4 },
                body: { ...base.typography.scale.body, ...override.typography.scale.body },
                bodySm: { ...base.typography.scale.bodySm, ...override.typography.scale.bodySm },
                caption: { ...base.typography.scale.caption, ...override.typography.scale.caption },
                label: { ...base.typography.scale.label, ...override.typography.scale.label },
                overline: {
                  ...base.typography.scale.overline,
                  ...override.typography.scale.overline,
                },
                kicker: { ...base.typography.scale.kicker, ...override.typography.scale.kicker },
              }
            : base.typography.scale,
        }
      : base.typography,
  };
}
