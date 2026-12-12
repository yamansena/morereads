/**
 * Tercih context'ine erişim kancası.
 */
import { useContext } from 'react';
import { PreferencesContext, type PreferencesContextValue } from '@/features/settings/PreferencesProvider';

/** Tercihleri ve değiştiricileri döndürür; `PreferencesProvider` dışında çağrılırsa hata fırlatır. */
export function usePreferences(): PreferencesContextValue {
  const value = useContext(PreferencesContext);
  if (!value) {
    throw new Error('usePreferences, PreferencesProvider içinde kullanılmalı.');
  }
  return value;
}
