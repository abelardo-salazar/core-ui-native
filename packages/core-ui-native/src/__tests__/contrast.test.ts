import { darkColors, lightColors, type CoreUIColors } from '../tokens/theme';

function hexToRgb(hex: string): [number, number, number] {
  const normalized = hex.replace('#', '');
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  return [r, g, b];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const sRGB = channel / 255;
    return sRGB <= 0.03928 ? sRGB / 12.92 : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const CONTRAST_PAIRS: readonly [keyof CoreUIColors, keyof CoreUIColors][] = [
  ['primaryContent', 'primary'],
  ['secondaryContent', 'secondary'],
  ['accentContent', 'accent'],
  ['neutralContent', 'neutral'],
  ['baseContent', 'base100'],
  ['baseContent', 'base200'],
  ['baseContent', 'base300'],
  ['baseContentMuted', 'base100'],
  ['baseContentMuted', 'base200'],
  ['baseContentMuted', 'base300'],
  ['infoContent', 'info'],
  ['successContent', 'success'],
  ['warningContent', 'warning'],
  ['errorContent', 'error'],
  ['errorFocusContent', 'errorFocus'],
];

describe('WCAG 2.2 AA contrast parity', () => {
  it.each(CONTRAST_PAIRS)('lightColors: %s on %s meets >= 4.5:1', (fgKey, bgKey) => {
    const ratio = contrastRatio(lightColors[fgKey], lightColors[bgKey]);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  it.each(CONTRAST_PAIRS)('darkColors: %s on %s meets >= 4.5:1', (fgKey, bgKey) => {
    const ratio = contrastRatio(darkColors[fgKey], darkColors[bgKey]);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });
});
