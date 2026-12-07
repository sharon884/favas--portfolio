import { createContext, useContext } from 'react';
import type { ThemeMode } from '@/shared/types/portfolio';

export interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  isDark: false,
  setTheme: () => undefined,
  toggleTheme: () => undefined,
});

/** Consumes the active portfolio color theme (light default or dark). */
export function useTheme() {
  return useContext(ThemeContext);
}
