import AsyncStorage from '@react-native-async-storage/async-storage';
import { StyleSheet } from 'react-native';
import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen, waitFor } from 'expo-router/testing-library';
import { PREFERENCES_STORAGE_KEY } from '@/features/settings/preferences';

async function openSettings() {
  await renderRouter('./app', { initialUrl: '/settings' });
  return screen.findByTestId('settings-screen');
}

async function storedPreferences(): Promise<Record<string, unknown>> {
  return JSON.parse((await AsyncStorage.getItem(PREFERENCES_STORAGE_KEY)) ?? '{}') as Record<string, unknown>;
}

describe('Ayarlar ekranı', () => {
  it('dil, tema ve vurgu seçeneklerini gösterir', async () => {
    await openSettings();
    expect(screen.getByRole('radio', { name: 'English' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'System' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Ocean Blue accent color' })).toBeChecked();
    expect(screen.getAllByRole('radio', { name: /accent color$/ })).toHaveLength(8);
  });

  it('dil değişimi yeniden başlatmadan tüm metinleri anında değiştirir ve kaydeder', async () => {
    const user = userEvent.setup();
    await openSettings();
    await user.press(screen.getByRole('radio', { name: 'Türkçe' }));
    expect(await screen.findByRole('header', { name: 'Dil' })).toBeOnTheScreen();
    expect(screen.getByRole('radio', { name: 'Koyu' })).toBeOnTheScreen();
    expect(screen.getByRole('radio', { name: 'Okyanus Mavisi vurgu rengi' })).toBeChecked();
    await waitFor(async () => expect((await storedPreferences()).language).toBe('tr'));
  });

  it('tema değişimi arka plan token’ını anında değiştirir ve kaydeder', async () => {
    const user = userEvent.setup();
    const root = await openSettings();
    expect(StyleSheet.flatten(root.props.style)).toMatchObject({ backgroundColor: '#F8FAFC' });
    await user.press(screen.getByRole('radio', { name: 'Dark' }));
    await waitFor(() =>
      expect(StyleSheet.flatten(screen.getByTestId('settings-screen').props.style)).toMatchObject({ backgroundColor: '#0F172A' }),
    );
    await waitFor(async () => expect((await storedPreferences()).themeMode).toBe('dark'));
  });

  it('vurgu rengi değişimi anında uygulanır ve kaydedilir', async () => {
    const user = userEvent.setup();
    await openSettings();
    await user.press(screen.getByRole('radio', { name: 'Coral accent color' }));
    expect(screen.getByRole('radio', { name: 'Coral accent color' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Ocean Blue accent color' })).not.toBeChecked();
    // Seçili radyo segmentleri vurgu dolgusunu kullanır; yeni renk hemen yansımalı.
    expect(screen.getByRole('radio', { name: 'English' })).toHaveStyle({ backgroundColor: '#F97316' });
    await waitFor(async () => expect((await storedPreferences()).accentId).toBe('coral'));
  });

  it('kayıtlı tercihlerle açılır', async () => {
    await AsyncStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify({ themeMode: 'dark', accentId: 'teal', language: 'tr' }));
    await openSettings();
    expect(screen.getByRole('radio', { name: 'Koyu' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Turkuaz vurgu rengi' })).toBeChecked();
  });
});
