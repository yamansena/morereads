import type { ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import i18n from '@/i18n';
import { PreferencesProvider } from '@/features/settings/PreferencesProvider';
import { PREFERENCES_STORAGE_KEY } from '@/features/settings/preferences';
import { usePreferences } from '@/hooks/usePreferences';
import { useSystemColorScheme } from '@/hooks/useSystemColorScheme';
import { ThemeProvider, useTheme } from './ThemeProvider';

jest.mock('@/hooks/useSystemColorScheme', () => ({ useSystemColorScheme: jest.fn(() => 'light') }));
const mockedSystemScheme = jest.mocked(useSystemColorScheme);

function Providers({ children }: { children: ReactNode }) {
  return (
    <PreferencesProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </PreferencesProvider>
  );
}

function useThemeAndPreferences() {
  return { theme: useTheme(), prefs: usePreferences() };
}

async function renderReady() {
  const hook = await renderHook(useThemeAndPreferences, { wrapper: Providers });
  await waitFor(() => expect(hook.result.current.prefs.ready).toBe(true));
  return hook;
}

beforeEach(async () => {
  await AsyncStorage.clear();
  mockedSystemScheme.mockReturnValue('light');
});

describe('tema davranışı', () => {
  it('varsayılan olarak sistem temasını ve Okyanus Mavisini kullanır', async () => {
    const { result } = await renderReady();
    expect(result.current.prefs.preferences.themeMode).toBe('system');
    expect(result.current.theme.scheme).toBe('light');
    expect(result.current.theme.colors.accent).toBe('#2563EB');
  });

  it('Sistem modunda cihaz şeması değişince tema canlı güncellenir', async () => {
    const hook = await renderReady();
    mockedSystemScheme.mockReturnValue('dark');
    await hook.rerender({});
    expect(hook.result.current.theme.scheme).toBe('dark');
    expect(hook.result.current.theme.colors.background).toBe('#0F172A');
  });

  it('Koyu mod seçilince cihaz açık olsa bile koyu tema uygulanır ve kaydedilir', async () => {
    const { result } = await renderReady();
    await act(() => result.current.prefs.setThemeMode('dark'));
    expect(result.current.theme.scheme).toBe('dark');
    await waitFor(async () =>
      expect(JSON.parse((await AsyncStorage.getItem(PREFERENCES_STORAGE_KEY)) ?? '{}').themeMode).toBe('dark'),
    );
  });

  it('vurgu değişince accent token anında güncellenir', async () => {
    const { result } = await renderReady();
    await act(() => result.current.prefs.setAccent('rose'));
    expect(result.current.theme.colors.accent).toBe('#EC4899');
  });

  it('açılışta kayıtlı tercihleri okur', async () => {
    await AsyncStorage.setItem(
      PREFERENCES_STORAGE_KEY,
      JSON.stringify({ themeMode: 'dark', accentId: 'amber', language: 'tr' }),
    );
    const { result } = await renderReady();
    expect(result.current.theme.scheme).toBe('dark');
    expect(result.current.theme.colors.accent).toBe('#F59E0B');
    expect(i18n.language).toBe('tr');
  });
});

describe('dil davranışı', () => {
  it('dil değişimi i18next dilini anında değiştirir ve kaydeder', async () => {
    const { result } = await renderReady();
    await act(() => result.current.prefs.setLanguage('tr'));
    expect(i18n.language).toBe('tr');
    expect(i18n.t('tabs.library')).toBe('Kütüphane');
    await act(() => result.current.prefs.setLanguage('en'));
    expect(i18n.t('tabs.library')).toBe('Library');
    await waitFor(async () =>
      expect(JSON.parse((await AsyncStorage.getItem(PREFERENCES_STORAGE_KEY)) ?? '{}').language).toBe('en'),
    );
  });
});
