/**
 * Profil ekranı: fotoğraf, ad, biyografi ve okuma istatistikleri.
 */
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { AppText } from '@/components/AppText';
import { Avatar } from '@/components/Avatar';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { Ionicons } from '@expo/vector-icons';
import { useBooks } from '@/hooks/useBooks';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { usePreferences } from '@/hooks/usePreferences';
import { BOOK_STATUSES } from '@/services/api';
import { useTheme } from '@/theme/ThemeProvider';
import { formatNumber } from '@/utils/format';
import { ASPECT_RATIOS } from './photoOps';
import { useProfilePhoto } from './ProfilePhotoProvider';

/** Profil ekranı. */
export function ProfileScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { colors, spacing } = useTheme();
  const { preferences } = usePreferences();
  const user = useCurrentUser();
  const books = useBooks({});
  const { photo } = useProfilePhoto();

  if (user.isPending) {
    return (
      <Screen>
        <ActivityIndicator style={styles.loader} color={colors.accentText} accessibilityLabel={t('common.loading')} />
      </Screen>
    );
  }
  if (user.isError) {
    return (
      <Screen>
        <AppText tone="danger">{t('common.errorBody')}</AppText>
      </Screen>
    );
  }

  const all = books.data ?? [];
  const pagesRead = all.filter((b) => b.status === 'read').reduce((sum, b) => sum + b.pageCount, 0);
  const stats = [
    ...BOOK_STATUSES.map((status) => ({
      key: status,
      label: t(`status.${status}`),
      value: all.filter((b) => b.status === status).length,
    })),
    { key: 'pages', label: t('profile.pagesRead'), value: pagesRead },
  ];

  return (
    <Screen scroll testID="profile-screen">
      <View style={[styles.header, { gap: spacing.md }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('profile.editPhoto')}
          onPress={() => router.push('/profile/edit-photo')}
          style={styles.avatarButton}
        >
          <Avatar
            name={user.data.name}
            uri={photo?.editedUri ?? user.data.avatarUri}
            size={112}
            adjustments={photo ? { brightness: photo.brightness, aspectRatio: ASPECT_RATIOS[photo.aspect] } : undefined}
            accessibilityLabel={t('profile.photoLabel', { name: user.data.name })}
          />
          <View style={[styles.editBadge, { backgroundColor: colors.accent, borderColor: colors.surface }]}>
            <Ionicons name="pencil" size={16} color={colors.onAccent} />
          </View>
        </Pressable>
        <AppText variant="title" accessibilityRole="header">
          {user.data.name}
        </AppText>
        <AppText tone="muted" style={styles.center}>
          {user.data.bio}
        </AppText>
      </View>

      <Card style={{ gap: spacing.md }}>
        <AppText variant="subtitle" weight="semibold" accessibilityRole="header">
          {t('profile.statsTitle')}
        </AppText>
        <View style={[styles.stats, { gap: spacing.md }]}>
          {stats.map((stat) => (
            <View key={stat.key} style={styles.stat} accessible accessibilityLabel={`${stat.label}: ${formatNumber(stat.value, preferences.language)}`}>
              <AppText variant="title" tone="accent">
                {formatNumber(stat.value, preferences.language)}
              </AppText>
              <AppText variant="caption" tone="muted" style={styles.center}>
                {stat.label}
              </AppText>
            </View>
          ))}
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  loader: { marginTop: 48 },
  header: { alignItems: 'center' },
  center: { textAlign: 'center' },
  avatarButton: { minWidth: 44, minHeight: 44 },
  editBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stats: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  stat: { alignItems: 'center', minWidth: 64, flex: 1 },
});
