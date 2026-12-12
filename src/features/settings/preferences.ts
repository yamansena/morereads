/**
 * Kullanıcı tercihlerinin modeli ve AsyncStorage ile okunup yazılması.
 *
 * Depodaki veri uygulamanın eski bir sürümünden kalmış ya da bozulmuş olabilir; bu yüzden her alan
 * ayrı ayrı doğrulanır ve geçersiz alanlar tek tek varsayılana düşer (tüm tercihleri sıfırlamak yerine).
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isAppLanguage, type AppLanguage } from '@/i18n/languages';
import { DEFAULT_ACCENT_ID, isAccentId, type AccentId } from '@/theme/palette';

/** Tema modu: Sistem, cihazın açık/koyu ayarını canlı takip eder. */
export type ThemeMode = 'light' | 'dark' | 'system';

/** Ayarlar ekranındaki sırayla tema modları. */
export const THEME_MODES: readonly ThemeMode[] = ['light', 'dark', 'system'];

/** Kalıcı kullanıcı tercihleri. */
export interface Preferences {
  readonly themeMode: ThemeMode;
  readonly accentId: AccentId;
  readonly language: AppLanguage;
}

/** AsyncStorage anahtarı; şema değişirse sürüm artırılır. */
export const PREFERENCES_STORAGE_KEY = 'morereads.preferences.v1';

function isThemeMode(value: unknown): value is ThemeMode {
  return typeof value === 'string' && (THEME_MODES as readonly string[]).includes(value);
}

/** Varsayılan tercihleri üretir; dil, cihaz dilinden gelir. */
export function defaultPreferences(deviceLanguage: AppLanguage): Preferences {
  return { themeMode: 'system', accentId: DEFAULT_ACCENT_ID, language: deviceLanguage };
}

/**
 * Depodan okunan ham metni doğrulanmış tercihlere çevirir.
 *
 * @param raw AsyncStorage'dan gelen değer (yoksa `null`).
 * @param deviceLanguage Kayıtlı dil yoksa kullanılacak cihaz dili.
 */
export function parsePreferences(raw: string | null, deviceLanguage: AppLanguage): Preferences {
  const defaults = defaultPreferences(deviceLanguage);
  if (raw === null) {
    return defaults;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return defaults;
  }
  if (parsed === null || typeof parsed !== 'object') {
    return defaults;
  }
  const record = parsed as Record<string, unknown>;
  return {
    themeMode: isThemeMode(record.themeMode) ? record.themeMode : defaults.themeMode,
    accentId: isAccentId(record.accentId) ? record.accentId : defaults.accentId,
    language: isAppLanguage(record.language) ? record.language : defaults.language,
  };
}

/** Tercihleri depodan okur; okuma hatasında varsayılanlara düşer. */
export async function loadPreferences(deviceLanguage: AppLanguage): Promise<Preferences> {
  try {
    return parsePreferences(await AsyncStorage.getItem(PREFERENCES_STORAGE_KEY), deviceLanguage);
  } catch {
    return defaultPreferences(deviceLanguage);
  }
}

/** Tercihleri depoya yazar. */
export async function savePreferences(preferences: Preferences): Promise<void> {
  await AsyncStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(preferences));
}
