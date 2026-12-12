/**
 * Ayarlar: dil, tema modu ve vurgu rengi. Her değişiklik anında uygulanır ve kaydedilir.
 */
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { SUPPORTED_LANGUAGES } from '@/i18n/languages';
import { usePreferences } from '@/hooks/usePreferences';
import { pickOnAccent } from '@/theme/buildTheme';
import { ACCENTS } from '@/theme/palette';
import { useTheme } from '@/theme/ThemeProvider';
import { THEME_MODES } from './preferences';

const SWATCH_SIZE = 48;

/** Ayarlar ekranı. */
export function SettingsScreen() {
  const { t } = useTranslation();
  const { preferences, setLanguage, setThemeMode, setAccent } = usePreferences();
  const { colors, spacing } = useTheme();
  const themeLabels = { light: t('settings.themeLight'), dark: t('settings.themeDark'), system: t('settings.themeSystem') };

  return (
    <Screen scroll testID="settings-screen">
      <Card style={{ gap: spacing.md }}>
        <AppText variant="subtitle" weight="semibold" accessibilityRole="header">
          {t('settings.language')}
        </AppText>
        <SegmentedControl
          role="radio"
          accessibilityLabel={t('settings.language')}
          value={preferences.language}
          onChange={setLanguage}
          // Dil adları her zaman kendi dilinde gösterilir; yanlış dili seçen kullanıcı da kendi dilini tanıyabilsin.
          options={SUPPORTED_LANGUAGES.map((value) => ({ value, label: t(`languages.${value}`) }))}
        />
      </Card>

      <Card style={{ gap: spacing.md }}>
        <AppText variant="subtitle" weight="semibold" accessibilityRole="header">
          {t('settings.theme')}
        </AppText>
        <SegmentedControl
          role="radio"
          accessibilityLabel={t('settings.theme')}
          value={preferences.themeMode}
          onChange={setThemeMode}
          options={THEME_MODES.map((value) => ({ value, label: themeLabels[value] }))}
        />
      </Card>

      <Card style={{ gap: spacing.md }}>
        <AppText variant="subtitle" weight="semibold" accessibilityRole="header">
          {t('settings.accent')}
        </AppText>
        <View accessibilityRole="radiogroup" accessibilityLabel={t('settings.accent')} style={[styles.swatches, { gap: spacing.md }]}>
          {ACCENTS.map((accent) => {
            const selected = accent.id === preferences.accentId;
            const name = t(`accents.${accent.id}`);
            return (
              <Pressable
                key={accent.id}
                accessibilityRole="radio"
                accessibilityLabel={t('settings.accentOption', { name })}
                accessibilityState={{ checked: selected }}
                onPress={() => setAccent(accent.id)}
                style={[
                  styles.swatch,
                  {
                    backgroundColor: accent.hex,
                    // Seçili rengin etrafındaki halka metin renginde; her temada belirgin olsun.
                    borderColor: selected ? colors.text : 'transparent',
                  },
                ]}
              >
                {selected ? <Ionicons name="checkmark" size={24} color={pickOnAccent(accent.hex)} /> : null}
              </Pressable>
            );
          })}
        </View>
        <AppText tone="accent" weight="semibold">
          {t(`accents.${preferences.accentId}`)}
        </AppText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  swatches: { flexDirection: 'row', flexWrap: 'wrap' },
  swatch: {
    width: SWATCH_SIZE,
    height: SWATCH_SIZE,
    borderRadius: SWATCH_SIZE / 2,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
