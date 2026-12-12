/**
 * Kütüphane listesi boşken duruma ve aramaya özel mesaj.
 */
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/EmptyState';
import type { BookStatus } from '@/services/api';

/** `LibraryEmptyState` özellikleri. */
export interface LibraryEmptyStateProps {
  readonly status: BookStatus;
  readonly search: string;
}

/** Arama varsa "sonuç yok", yoksa aktif sekmeye özel boş durum gösterir. */
export function LibraryEmptyState({ status, search }: LibraryEmptyStateProps) {
  const { t } = useTranslation();
  if (search) {
    return (
      <EmptyState
        testID="library-empty"
        icon="search-outline"
        title={t('library.empty.searchTitle', { query: search })}
        body={t('library.empty.searchBody')}
      />
    );
  }
  const icons = { toRead: 'bookmark-outline', reading: 'book-outline', read: 'checkmark-done-outline' } as const;
  return (
    <EmptyState
      testID="library-empty"
      icon={icons[status]}
      title={t(`library.empty.${status}Title`)}
      body={t(`library.empty.${status}Body`)}
    />
  );
}
