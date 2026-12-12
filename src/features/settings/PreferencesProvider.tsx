/**
 * Kullanıcı tercihlerini (tema modu, vurgu rengi, dil) uygulama genelinde sağlayan context.
 *
 * Tercihler açılışta AsyncStorage'dan okunur; okuma bitene kadar `ready` false kalır ki
 * kök düzen splash ekranını tutabilsin ve kullanıcı yanlış tema/dille bir kare görmesin.
 */
import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import i18n, { getDeviceLanguage, type AppLanguage } from '@/i18n';
import type { AccentId } from '@/theme/palette';
import {
  defaultPreferences,
  loadPreferences,
  savePreferences,
  type Preferences,
  type ThemeMode,
} from './preferences';

/** Context'in sunduğu değer. */
export interface PreferencesContextValue {
  readonly preferences: Preferences;
  /** Depodan okuma tamamlandı mı. */
  readonly ready: boolean;
  setThemeMode(mode: ThemeMode): void;
  setAccent(accentId: AccentId): void;
  setLanguage(language: AppLanguage): void;
}

/** Tercih context'i; doğrudan değil `usePreferences` ile kullanılır. */
export const PreferencesContext = createContext<PreferencesContextValue | null>(null);

/** `PreferencesProvider` özellikleri. */
export interface PreferencesProviderProps {
  readonly children: ReactNode;
}

/** Tercihleri yükler, değişiklikleri hem uygular hem kalıcı hale getirir. */
export function PreferencesProvider({ children }: PreferencesProviderProps) {
  const [preferences, setPreferences] = useState<Preferences>(() =>
    defaultPreferences(getDeviceLanguage()),
  );
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void loadPreferences(getDeviceLanguage()).then(async (loaded) => {
      if (cancelled) return;
      // Dil, i18next'e ready'den önce uygulanır; aksi halde ilk ekran bir kare cihaz dilinde görünür.
      await i18n.changeLanguage(loaded.language);
      setPreferences(loaded);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const update = useCallback((patch: Partial<Preferences>) => {
    setPreferences((current) => {
      const next = { ...current, ...patch };
      // Yazma hatası kullanıcıyı engellememeli: değişiklik bu oturumda yine de geçerli kalır.
      savePreferences(next).catch(() => undefined);
      return next;
    });
  }, []);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      preferences,
      ready,
      setThemeMode: (themeMode) => update({ themeMode }),
      setAccent: (accentId) => update({ accentId }),
      setLanguage: (language) => {
        // changeLanguage, useTranslation kullanan tüm bileşenleri yeniden çizer; yeniden başlatma gerekmez.
        void i18n.changeLanguage(language);
        update({ language });
      },
    }),
    [preferences, ready, update],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}
