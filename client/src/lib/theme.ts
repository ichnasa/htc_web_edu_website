import { createContext, useContext, useState, useEffect, createElement } from 'react';
import type { ReactNode } from 'react';

export type Theme = 'beige' | 'slate';

interface ThemeContextType {
  theme: Theme;
  setTheme: (t: Theme) => void;
}

const STORAGE_KEY = 'webdevlearn_theme';

export const ThemeContext = createContext<ThemeContextType>({
  theme: 'beige',
  setTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    return (localStorage.getItem(STORAGE_KEY) as Theme) || 'beige';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'slate');
  }, [theme]);

  const setTheme = (t: Theme) => {
    localStorage.setItem(STORAGE_KEY, t);
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.classList.toggle('dark', t === 'slate');
    setThemeState(t);
  };

  return createElement(ThemeContext.Provider, { value: { theme, setTheme } }, children);
}
