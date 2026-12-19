/**
 * Base color palette mirrored with exact parity from
 * `@abelardo-salazar/core-ui-design-system` (`src/tailwind.css`).
 */
export const palette = {
  navy: '#302b6e',
  navyDark: '#28245b',
  lavender: '#b7b1ff',
  lavenderLight: '#cfcbff',

  forest: '#235e43',
  forestDark: '#1c4b36',
  mint: '#2dd287',
  mintLight: '#40d692',

  olive: '#426020',
  oliveDark: '#354c19',
  lime: '#9ed261',
  limeLight: '#aad875',

  gray800: '#282524',
  gray600: '#57534e',
  gray400: '#a8a29e',
  pitchBlack: '#0d0c0c',
  white: '#ffffff',
  offWhite: '#fcfcfc',
  black: '#000000',
  blackSoft: '#141414',

  // Surface and neutral steps
  lightBase300: '#f3f4f6',
  darkNeutralFocus: '#e5e5e5',
  darkBase200: '#1f1f1f',
  darkBase300: '#292929',

  // Feedback colors
  blue: '#3b82f6',
  green: '#22c55e',
  yellow: '#eab308',
  red: '#ef4444',
  redDark: '#b91c1c',
  redLight: '#f87171',
} as const;

export type PaletteColor = (typeof palette)[keyof typeof palette];
