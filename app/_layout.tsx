/**
 * Kök düzen: sağlayıcılar, splash yönetimi ve Stack navigasyonu.
 */
import { useEffect, useMemo } from 'react';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider as NavigationThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';
import '@/i18n';
import { usePreferences } from '@/hooks/usePreferences';
import { AppProviders } from '@/providers/AppProviders';
import { useTheme } from '@/theme/ThemeProvider';

// Tercihler okunana kadar splash ekranda kalınır; aksi halde bir kare yanlış tema/dil görünür.
void SplashScreen.preventAutoHideAsync().catch(() => undefined);

/** Uygulamanın kök bileşeni. */
export default function RootLayout() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}

function RootNavigator() {
  const { t } = useTranslation();
  const { ready } = usePreferences();
  const theme = useTheme();
  const { colors } = theme;

  useEffect(() => {
    if (ready) {
      void SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [ready]);

  // React Navigation'ın kendi teması (başlık, geçiş arka planları) bizim token'larımızdan beslenir.
  const navigationTheme = useMemo(() => {
    const base = theme.scheme === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.accentText,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        notification: colors.accent,
      },
    };
  }, [theme.scheme, colors]);

  if (!ready) {
    return null;
  }

  return (
    <NavigationThemeProvider value={navigationTheme}>
      <StatusBar style={theme.scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.accentText,
          headerTitleStyle: { color: colors.text },
          contentStyle: { backgroundColor: colors.background },
          headerBackTitle: t('common.back'),
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="settings" options={{ title: t('settings.title') }} />
        <Stack.Screen name="book/[id]" options={{ title: t('book.title') }} />
        <Stack.Screen name="profile/edit-photo" options={{ title: t('photoEditor.title'), presentation: 'modal' }} />
      </Stack>
    </NavigationThemeProvider>
  );
}
