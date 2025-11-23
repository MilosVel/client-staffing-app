export const THEME = {
  DARK: 'dark',
  LIGHT: 'light',
} as const;

type ThemeKeys = keyof typeof THEME;
export type Theme = (typeof THEME)[ThemeKeys];
