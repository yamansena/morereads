/**
 * Kitap detayı: bilgiler, durum değiştirme, puan ve not.
 */
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppText } from '@/components/AppText';
import { BookCover } from '@/components/BookCover';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { useBook, useUpdateBookStatus } from '@/hooks/useBooks';
import { usePreferences } from '@/hooks/usePreferences';
import { BOOK_STATUSES, type Book } from '@/services/api';
import { useTheme } from '@/theme/ThemeProvider';
import { formatDate } from '@/utils/format';
import { ReviewForm } from './ReviewForm';

/** `BookDetailScreen` özellikleri. */
export interface BookDetailScreenProps {
  readonly bookId: string;
}

/** Kitap detay ekranı. */
export function BookDetailScreen({ bookId }: BookDetailScreenProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const query = useBook(bookId);

  if (query.isPending) {
    return (
      <Screen>
        <ActivityIndicator style={styles.loader} color={colors.accentText} accessibilityLabel={t('common.loading')} />
      </Screen>
    );
  }
  if (query.isError) {
    return (
      <Screen>
        <EmptyState
          icon="cloud-offline-outline"
          title={t('common.errorTitle')}
          body={t('common.errorBody')}
          action={<Button label={t('common.retry')} onPress={() => void query.refetch()} />}
        />
      </Screen>
    );
  }
  if (query.data === null) {
    return (
      <Screen testID="book-not-found">
        <EmptyState icon="help-circle-outline" title={t('book.notFoundTitle')} body={t('book.notFoundBody')} />
      </Screen>
    );
  }
  return <BookDetailContent book={query.data} />;
}

function BookDetailContent({ book }: { book: Book }) {
  const { t } = useTranslation();
  const { preferences } = usePreferences();
  const { spacing } = useTheme();
  const updateStatus = useUpdateBookStatus(book.id);

  return (
    <Screen scroll testID="book-detail-screen">
      <View style={[styles.hero, { gap: spacing.md }]}>
        <BookCover title={book.title} color={book.coverColor} size="large" accessibilityLabel={t('book.coverLabel', { title: book.title })} />
        <AppText variant="title" accessibilityRole="header" style={styles.center}>
          {book.title}
        </AppText>
        <AppText variant="subtitle" tone="muted" style={styles.center}>
          {t('book.byAuthor', { author: book.author })}
        </AppText>
        <AppText tone="muted">{t('book.pages', { count: book.pageCount })}</AppText>
        <AppText variant="caption" tone="muted">
          {t('book.addedOn', { date: formatDate(book.addedAt, preferences.language) })}
        </AppText>
      </View>

      <Card style={{ gap: spacing.md }}>
        <AppText variant="subtitle" weight="semibold" accessibilityRole="header">
          {t('book.statusLabel')}
        </AppText>
        <SegmentedControl
          role="radio"
          accessibilityLabel={t('book.statusLabel')}
          value={book.status}
          onChange={(status) => updateStatus.mutate(status)}
          options={BOOK_STATUSES.map((value) => ({ value, label: t(`status.${value}`) }))}
        />
      </Card>

      {/* key: başka bir kitaba geçildiğinde form yerel durumu sıfırlansın diye. */}
      <ReviewForm key={book.id} book={book} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  loader: { marginTop: 48 },
  hero: { alignItems: 'center' },
  center: { textAlign: 'center' },
});
