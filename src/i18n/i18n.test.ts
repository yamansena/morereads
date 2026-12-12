import en from './en.json';
import tr from './tr.json';
import i18n from './index';
import { detectLanguage, localeTagFor } from './languages';

/** İç içe JSON nesnesinin tüm yaprak anahtarlarını nokta ile birleştirerek listeler. */
function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) =>
    value !== null && typeof value === 'object'
      ? flattenKeys(value as Record<string, unknown>, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}

describe('çeviri dosyaları', () => {
  it('tr.json ve en.json aynı anahtarlara sahip', () => {
    expect(flattenKeys(tr).sort()).toEqual(flattenKeys(en).sort());
  });

  it('boş çeviri yok', () => {
    for (const file of [tr, en]) {
      const values = flattenKeys(file).map((key) =>
        key.split('.').reduce<unknown>((acc, part) => (acc as Record<string, unknown>)[part], file),
      );
      expect(values.every((v) => typeof v === 'string' && v.trim().length > 0)).toBe(true);
    }
  });
});

describe('detectLanguage', () => {
  it('Türkçe cihazda Türkçe seçer', () => {
    expect(detectLanguage([{ languageCode: 'tr' }])).toBe('tr');
  });
  it('İngilizce cihazda İngilizce seçer', () => {
    expect(detectLanguage([{ languageCode: 'en' }])).toBe('en');
  });
  it('desteklenmeyen dilde İngilizceye düşer', () => {
    expect(detectLanguage([{ languageCode: 'de' }, { languageCode: 'tr' }])).toBe('en');
  });
  it('dil kodu yoksa veya liste boşsa İngilizceye düşer', () => {
    expect(detectLanguage([{ languageCode: null }])).toBe('en');
    expect(detectLanguage([])).toBe('en');
  });
});

describe('localeTagFor', () => {
  it('dillere doğru yerel ayarı verir', () => {
    expect(localeTagFor('tr')).toBe('tr-TR');
    expect(localeTagFor('en')).toBe('en-US');
  });
});

describe('i18next sayı biçimlendirme', () => {
  it('sayfa sayısını dile göre biçimlendirir', async () => {
    await i18n.changeLanguage('tr');
    expect(i18n.t('book.pages', { count: 1463 })).toBe('1.463 sayfa');
    await i18n.changeLanguage('en');
    expect(i18n.t('book.pages', { count: 1463 })).toBe('1,463 pages');
    expect(i18n.t('book.pages', { count: 1 })).toBe('1 page');
  });
});
