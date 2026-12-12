/**
 * i18next yapılandırması.
 *
 * Tek bir i18next örneği oluşturulur ve cihaz diliyle senkron olarak başlatılır; kayıtlı dil tercihi
 * AsyncStorage'dan okununca `PreferencesProvider` tarafından `changeLanguage` ile uygulanır.
 */
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import en from './en.json';
import tr from './tr.json';
import { detectLanguage, FALLBACK_LANGUAGE, type AppLanguage } from './languages';

export * from './languages';

/** Çeviri kaynakları; anahtar tipi İngilizce dosyadan türetilir. */
export const resources = {
  en: { translation: en },
  tr: { translation: tr },
} as const;

/** Cihaz ayarlarından başlangıç dilini belirler. */
export function getDeviceLanguage(): AppLanguage {
  return detectLanguage(getLocales());
}

// initAsync: false, ilk render'dan önce çevirilerin hazır olmasını sağlar; aksi halde ilk karede anahtarlar görünür.
void i18n.use(initReactI18next).init({
  resources,
  lng: getDeviceLanguage(),
  fallbackLng: FALLBACK_LANGUAGE,
  initAsync: false,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
  returnNull: false,
});

export default i18n;
