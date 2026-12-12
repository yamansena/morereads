/**
 * Seçili dile göre sayı ve tarih biçimlendirme yardımcıları.
 *
 * `Intl` nesneleri oluşturmak görece pahalı olduğundan dil başına önbelleğe alınır;
 * listelerde her satır için yeniden oluşturulmaları kaydırma performansını düşürür.
 */
import { localeTagFor, type AppLanguage } from '@/i18n/languages';

const numberFormatters = new Map<AppLanguage, Intl.NumberFormat>();
const dateFormatters = new Map<AppLanguage, Intl.DateTimeFormat>();

/** Sayıyı seçili dilin basamak ayırıcılarıyla biçimlendirir (ör. TR: 1.234, EN: 1,234). */
export function formatNumber(value: number, language: AppLanguage): string {
  let formatter = numberFormatters.get(language);
  if (!formatter) {
    formatter = new Intl.NumberFormat(localeTagFor(language));
    numberFormatters.set(language, formatter);
  }
  return formatter.format(value);
}

/** Tarihi seçili dilde okunabilir uzun biçimde döndürür (ör. TR: 5 Mart 2024, EN: March 5, 2024). */
export function formatDate(value: Date | string, language: AppLanguage): string {
  let formatter = dateFormatters.get(language);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(localeTagFor(language), {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      // Mock tarihler UTC gün olarak saklanıyor; saat dilimi kayması bir gün öncesini göstermesin.
      timeZone: 'UTC',
    });
    dateFormatters.set(language, formatter);
  }
  return formatter.format(typeof value === 'string' ? new Date(value) : value);
}
