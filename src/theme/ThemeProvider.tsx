/**
 * Tercihlere ve cihaz şemasına göre aktif temayı hesaplayıp sağlayan context.
 */
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { usePreferences } from '@/hooks/usePreferences';
import { useSystemColorScheme } from '@/hooks/useSystemColorScheme';
import { buildTheme, type Theme } from './buildTheme';

const ThemeContext = createContext<Theme | null>(null);

/** `ThemeProvider` özellikleri. */
export interface ThemeProviderProps {
  readonly children: ReactNode;
}

/** Aktif temayı sağlar; `PreferencesProvider` içinde kullanılmalıdır. */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const { preferences } = usePreferences();
  const systemScheme = useSystemColorScheme();
  const scheme = preferences.themeMode === 'system' ? systemScheme : preferences.themeMode;
  // buildTheme kontrast ayarı için döngü çalıştırdığından yalnızca girdiler değişince yeniden hesaplanır.
  const theme = useMemo(() => buildTheme(scheme, preferences.accentId), [scheme, preferences.accentId]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

/** Aktif temayı döndürür. Bileşenler renkleri yalnızca buradan okur. */
export function useTheme(): Theme {
  const theme = useContext(ThemeContext);
  if (!theme) {
    throw new Error('useTheme, ThemeProvider içinde kullanılmalı.');
  }
  return theme;
}
