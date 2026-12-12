/**
 * Kitap kulüpleri ekranı. Faz 1'de yalnızca iskelet ve boş durum.
 */
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';

/** Kulüpler ekranı. */
export function ClubsScreen() {
  const { t } = useTranslation();
  return (
    <Screen testID="clubs-screen">
      <EmptyState icon="people-outline" title={t('clubs.emptyTitle')} body={t('clubs.emptyBody')} />
    </Screen>
  );
}
