import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadPreferences, parsePreferences, PREFERENCES_STORAGE_KEY, savePreferences } from './preferences';

describe('parsePreferences', () => {
  it('kayıt yoksa varsayılanları ve cihaz dilini kullanır', () => {
    expect(parsePreferences(null, 'tr')).toEqual({ themeMode: 'system', accentId: 'ocean', language: 'tr' });
  });

  it('bozuk JSON varsayılanlara düşer', () => {
    expect(parsePreferences('{oops', 'en')).toEqual({ themeMode: 'system', accentId: 'ocean', language: 'en' });
  });

  it('geçersiz alanları tek tek varsayılana çeker, geçerlileri korur', () => {
    const raw = JSON.stringify({ themeMode: 'dark', accentId: 'neon', language: 'de' });
    expect(parsePreferences(raw, 'tr')).toEqual({ themeMode: 'dark', accentId: 'ocean', language: 'tr' });
  });

  it('JSON nesne değilse varsayılanlara düşer', () => {
    expect(parsePreferences('42', 'en').accentId).toBe('ocean');
    expect(parsePreferences('null', 'en').themeMode).toBe('system');
  });
});

describe('AsyncStorage kalıcılığı', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('kaydedilen tercih geri okunur', async () => {
    await savePreferences({ themeMode: 'light', accentId: 'teal', language: 'en' });
    expect(await AsyncStorage.getItem(PREFERENCES_STORAGE_KEY)).toContain('teal');
    expect(await loadPreferences('tr')).toEqual({ themeMode: 'light', accentId: 'teal', language: 'en' });
  });

  it('okuma hatasında varsayılanlara düşer', async () => {
    jest.spyOn(AsyncStorage, 'getItem').mockRejectedValueOnce(new Error('disk'));
    expect(await loadPreferences('tr')).toEqual({ themeMode: 'system', accentId: 'ocean', language: 'tr' });
  });
});
