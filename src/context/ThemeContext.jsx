import { createContext, useContext, useEffect } from 'react';

const ThemeContext = createContext(null);

// The site uses the light theme only (no dark mode, no switcher).
const value = { theme: 'light', isLight: true, isDark: false };

export function ThemeProvider({ children }) {
  useEffect(() => {
    document.body.classList.add('theme-light');
  }, []);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}
