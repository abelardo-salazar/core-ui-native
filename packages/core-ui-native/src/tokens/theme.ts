import { palette } from './palette';

export type ColorSchemeMode = 'system' | 'light' | 'dark';
export type ResolvedColorScheme = 'light' | 'dark';

export interface CoreUIColors {
  primary: string;
  primaryFocus: string;
  primaryContent: string;

  secondary: string;
  secondaryFocus: string;
  secondaryContent: string;

  accent: string;
  accentFocus: string;
  accentContent: string;

  neutral: string;
  neutralFocus: string;
  neutralContent: string;

  base100: string;
  base200: string;
  base300: string;
  baseContent: string;
  baseContentMuted: string;

  info: string;
  infoContent: string;
  success: string;
  successContent: string;
  warning: string;
  warningContent: string;
  error: string;
  errorContent: string;
  errorFocus: string;
  errorFocusContent: string;

  overlay: string;
}

export interface CoreUIShadowToken {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export interface CoreUIShadows {
  none: CoreUIShadowToken;
  sm: CoreUIShadowToken;
  md: CoreUIShadowToken;
  lg: CoreUIShadowToken;
}

export interface CoreUIZIndex {
  dropdown: number;
  sticky: number;
  modal: number;
  toast: number;
}

export interface CoreUIMotion {
  fast: number;
  normal: number;
}

export interface CoreUIRadii {
  none: number;
  sm: number;
  btn: number;
  md: number;
  box: number;
  pill: number;
}

export interface CoreUISpacing {
  none: number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  '2xl': number;
  '3xl': number;
}

export type SpacingToken = keyof CoreUISpacing;

export interface TypographyStyleToken {
  fontSize: number;
  lineHeight: number;
  fontWeight: '400' | '500' | '700';
  letterSpacing: number;
  textTransform?: 'none' | 'capitalize' | 'uppercase' | 'lowercase';
}

export interface CoreUITypography {
  fontFamily: {
    regular: string;
    medium: string;
    bold: string;
  };
  scale: {
    display: TypographyStyleToken;
    h1: TypographyStyleToken;
    h2: TypographyStyleToken;
    h3: TypographyStyleToken;
    h4: TypographyStyleToken;
    body: TypographyStyleToken;
    bodySm: TypographyStyleToken;
    caption: TypographyStyleToken;
    label: TypographyStyleToken;
    overline: TypographyStyleToken;
    kicker: TypographyStyleToken;
  };
}

export type TypographyVariant = keyof CoreUITypography['scale'];

export interface CoreUIMetrics {
  /** Minimum WCAG 2.2 AA touch target size in points. */
  minTouchTarget: number;
}

export interface CoreUITheme {
  scheme: ResolvedColorScheme;
  colors: CoreUIColors;
  radii: CoreUIRadii;
  spacing: CoreUISpacing;
  typography: CoreUITypography;
  metrics: CoreUIMetrics;
  shadows: CoreUIShadows;
  zIndex: CoreUIZIndex;
  motion: CoreUIMotion;
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

export type CoreUIThemeOverride = DeepPartial<Omit<CoreUITheme, 'scheme'>>;

export const lightColors: CoreUIColors = {
  primary: palette.navy,
  primaryFocus: palette.navyDark,
  primaryContent: palette.white,

  secondary: palette.forest,
  secondaryFocus: palette.forestDark,
  secondaryContent: palette.white,

  accent: palette.olive,
  accentFocus: palette.oliveDark,
  accentContent: palette.white,

  neutral: palette.gray800,
  neutralFocus: palette.pitchBlack,
  neutralContent: palette.white,

  base100: palette.white,
  base200: palette.offWhite,
  base300: palette.lightBase300,
  baseContent: palette.gray800,
  baseContentMuted: palette.gray600,

  info: palette.blue,
  // Intentional WCAG 2.2 AA divergence from web (#ffffff on #3b82f6 is 3.68:1; black is 5.71:1).
  infoContent: palette.black,
  success: palette.green,
  successContent: palette.black,
  warning: palette.yellow,
  warningContent: palette.black,
  error: palette.red,
  errorContent: palette.black,
  errorFocus: palette.redDark,
  errorFocusContent: palette.white,

  overlay: 'rgba(0, 0, 0, 0.45)',
};

export const darkColors: CoreUIColors = {
  primary: palette.lavender,
  primaryFocus: palette.lavenderLight,
  primaryContent: palette.black,

  secondary: palette.mint,
  secondaryFocus: palette.mintLight,
  secondaryContent: palette.black,

  accent: palette.lime,
  accentFocus: palette.limeLight,
  accentContent: palette.black,

  neutral: palette.white,
  neutralFocus: palette.darkNeutralFocus,
  neutralContent: palette.black,

  base100: palette.blackSoft,
  base200: palette.darkBase200,
  base300: palette.darkBase300,
  baseContent: palette.white,
  baseContentMuted: palette.gray400,

  info: palette.blue,
  infoContent: palette.black,
  success: palette.green,
  successContent: palette.black,
  warning: palette.yellow,
  warningContent: palette.black,
  error: palette.red,
  errorContent: palette.black,
  errorFocus: palette.redLight,
  errorFocusContent: palette.black,

  overlay: 'rgba(0, 0, 0, 0.65)',
};

export const radii: CoreUIRadii = {
  none: 0,
  sm: 4,
  btn: 8,
  md: 12,
  box: 16,
  pill: 9999,
};

export const spacing: CoreUISpacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
};

export const typography: CoreUITypography = {
  fontFamily: {
    regular: 'Ubuntu_400Regular',
    medium: 'Ubuntu_500Medium',
    bold: 'Ubuntu_700Bold',
  },
  scale: {
    display: { fontSize: 32, lineHeight: 40, fontWeight: '700', letterSpacing: -0.5 },
    h1: { fontSize: 28, lineHeight: 36, fontWeight: '700', letterSpacing: -0.25 },
    h2: { fontSize: 24, lineHeight: 32, fontWeight: '700', letterSpacing: 0 },
    h3: { fontSize: 20, lineHeight: 28, fontWeight: '500', letterSpacing: 0 },
    h4: { fontSize: 18, lineHeight: 26, fontWeight: '500', letterSpacing: 0 },
    body: { fontSize: 16, lineHeight: 24, fontWeight: '400', letterSpacing: 0 },
    bodySm: { fontSize: 14, lineHeight: 20, fontWeight: '400', letterSpacing: 0 },
    caption: { fontSize: 12, lineHeight: 16, fontWeight: '400', letterSpacing: 0.2 },
    label: { fontSize: 14, lineHeight: 20, fontWeight: '500', letterSpacing: 0.1 },
    overline: {
      fontSize: 11,
      lineHeight: 16,
      fontWeight: '700',
      letterSpacing: 1.2,
      textTransform: 'uppercase',
    },
    kicker: {
      fontSize: 11,
      lineHeight: 16,
      fontWeight: '700',
      letterSpacing: 1.2,
      textTransform: 'uppercase',
    },
  },
};

export const metrics: CoreUIMetrics = {
  minTouchTarget: 44,
};

export const lightShadows: CoreUIShadows = {
  none: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  md: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 6,
  },
};

export const darkShadows: CoreUIShadows = {
  none: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 2,
  },
  md: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.32,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.36,
    shadowRadius: 12,
    elevation: 6,
  },
};

export const zIndex: CoreUIZIndex = {
  dropdown: 50,
  sticky: 100,
  modal: 200,
  toast: 300,
};

export const motion: CoreUIMotion = {
  fast: 150,
  normal: 300,
};

export const lightTheme: CoreUITheme = {
  scheme: 'light',
  colors: lightColors,
  radii,
  spacing,
  typography,
  metrics,
  shadows: lightShadows,
  zIndex,
  motion,
};

export const darkTheme: CoreUITheme = {
  scheme: 'dark',
  colors: darkColors,
  radii,
  spacing,
  typography,
  metrics,
  shadows: darkShadows,
  zIndex,
  motion,
};
