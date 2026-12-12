/**
 * Desteklenen diller ve cihaz dilinden uygulama diline eşleme.
 */

/** Uygulamanın desteklediği diller. */
export type AppLanguage = 'tr' | 'en';

/** Ayarlar ekranındaki sırayla desteklenen diller. */
export const SUPPORTED_LANGUAGES: readonly AppLanguage[] = ['tr', 'en'];

/** Cihaz dili desteklenmiyorsa kullanılacak dil. */
export const FALLBACK_LANGUAGE: AppLanguage = 'en';

/** Değerin desteklenen bir dil kodu olup olmadığını kontrol eder. */
export function isAppLanguage(value: unknown): value is AppLanguage {
  return typeof value === 'string' && (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

/**
 * Cihazın tercih ettiği diller listesinden uygulama dilini seçer.
 *
 * Yalnızca kullanıcının birinci tercihine bakılır: listedeki ikinci bir dili seçmek,
 * örneğin Almanca kullanan birine Türkçe göstermek gibi şaşırtıcı sonuçlar doğurabilir.
 */
export function detectLanguage(locales: readonly { languageCode: string | null }[]): AppLanguage {
  const primary = locales[0]?.languageCode?.toLowerCase();
  return isAppLanguage(primary) ? primary : FALLBACK_LANGUAGE;
}

/** Tarih/sayı biçimlendirmede kullanılan BCP 47 yerel ayarı. */
export function localeTagFor(language: AppLanguage): string {
  return language === 'tr' ? 'tr-TR' : 'en-US';
}
