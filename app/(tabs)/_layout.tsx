/**
 * Alt sekme düzeni: Kütüphane, Kulüpler, Profil.
 */
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { IconButton } from '@/components/IconButton';
import { useTheme } from '@/theme/ThemeProvider';

/** Sekme navigasyonu. Başlıklar `t` ile okunduğu için dil değişince anında güncellenir. */
export default function TabsLayout() {
  const { t } = useTranslation();
  const router = useRouter();
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTitleStyle: { color: colors.text },
        headerTintColor: colors.text,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarActiveTintColor: colors.accentText,
        tabBarInactiveTintColor: colors.textMuted,
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen
        name="library"
        options={{
          title: t('library.title'),
          tabBarLabel: t('tabs.library'),
          tabBarAccessibilityLabel: t('tabs.library'),
          tabBarIcon: ({ focused, size }) => <Ionicons name="library-outline" color={focused ? colors.accentText : colors.textMuted} size={size} />,
        }}
      />
      <Tabs.Screen
        name="clubs"
        options={{
          title: t('clubs.title'),
          tabBarLabel: t('tabs.clubs'),
          tabBarAccessibilityLabel: t('tabs.clubs'),
          tabBarIcon: ({ focused, size }) => <Ionicons name="people-outline" color={focused ? colors.accentText : colors.textMuted} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('profile.title'),
          tabBarLabel: t('tabs.profile'),
          tabBarAccessibilityLabel: t('tabs.profile'),
          tabBarIcon: ({ focused, size }) => <Ionicons name="person-circle-outline" color={focused ? colors.accentText : colors.textMuted} size={size} />,
          headerRight: () => (
            <IconButton icon="settings-outline" accessibilityLabel={t('profile.openSettings')} onPress={() => router.push('/settings')} />
          ),
        }}
      />
    </Tabs>
  );
}
