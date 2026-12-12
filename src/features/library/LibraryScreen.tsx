/**
 * Kişisel kütüphane ekranı: arama, durum sekmeleri ve kitap listesi.
 */
import { useDeferredValue, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { keepPreviousData } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { AppText } from '@/components/AppText';
import { BookCard } from '@/components/BookCard';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { SearchInput } from '@/components/SearchInput';
import { SegmentedControl } from '@/components/SegmentedControl';
import { useBooks } from '@/hooks/useBooks';
import { BOOK_STATUSES, type BookStatus } from '@/services/api';
import { useTheme } from '@/theme/ThemeProvider';
import { LibraryEmptyState } from './LibraryEmptyState';

/** Kütüphane ekranı. */
export function LibraryScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { colors, spacing } = useTheme();
  const [status, setStatus] = useState<BookStatus>('toRead');
  const [search, setSearch] = useState('');
  // Ertelenmiş değer, hızlı yazarken her tuşta liste yeniden çizilip yazmanın takılmasını önler.
  const deferredSearch = useDeferredValue(search.trim());
  const query = useBooks({ status, search: deferredSearch || undefined }, { placeholderData: keepPreviousData });

  let body;
  if (query.isPending) {
    body = <ActivityIndicator style={styles.loader} color={colors.accentText} accessibilityLabel={t('common.loading')} />;
  } else if (query.isError) {
    body = (
      <EmptyState
        icon="cloud-offline-outline"
        title={t('common.errorTitle')}
        body={t('common.errorBody')}
        action={<Button label={t('common.retry')} onPress={() => void query.refetch()} />}
      />
    );
  } else {
    body = (
      <FlatList
        data={query.data}
        keyExtractor={(book) => book.id}
        renderItem={({ item }) => <BookCard book={item} onPress={(book) => router.push(`/book/${book.id}`)} />}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        ListEmptyComponent={<LibraryEmptyState status={status} search={deferredSearch} />}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      />
    );
  }

  return (
    <Screen testID="library-screen">
      {/* Arama ve sekmeler listenin dışında sabit durur: yükleme ile liste arasında geçişte yeniden
          mount edilmezler (yarım kalan dokunuş kaybolmaz) ve kaydırırken de erişilebilir kalırlar. */}
      <View style={{ gap: spacing.md, padding: spacing.lg }}>
        <SearchInput
          value={search}
          onChangeText={setSearch}
          placeholder={t('library.searchPlaceholder')}
          accessibilityLabel={t('library.searchLabel')}
          clearLabel={t('library.clearSearch')}
        />
        <SegmentedControl
          accessibilityLabel={t('library.statusFilterLabel')}
          value={status}
          onChange={setStatus}
          options={BOOK_STATUSES.map((value) => ({ value, label: t(`status.${value}`) }))}
        />
        {query.data && query.data.length > 0 ? (
          <AppText variant="caption" tone="muted" accessibilityLiveRegion="polite">
            {t('library.bookCount', { count: query.data.length })}
          </AppText>
        ) : null}
      </View>
      {body}
    </Screen>
  );
}

const styles = StyleSheet.create({ loader: { marginTop: 48 } });
