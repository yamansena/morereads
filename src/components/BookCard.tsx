/**
 * Kütüphane listesindeki kitap satırı.
 */
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { Book } from '@/services/api';
import { useTheme } from '@/theme/ThemeProvider';
import { MIN_TOUCH_TARGET } from '@/theme/tokens';
import { AppText } from './AppText';
import { BookCover } from './BookCover';

/** `BookCard` özellikleri. */
export interface BookCardProps {
  readonly book: Book;
  readonly onPress: (book: Book) => void;
}

/** Kapak, başlık, yazar, sayfa sayısı ve (varsa) puan gösteren dokunulabilir kart. */
export function BookCard({ book, onPress }: BookCardProps) {
  const { t } = useTranslation();
  const { colors, radius, spacing } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('library.openBook', { title: book.title, author: book.author })}
      onPress={() => onPress(book)}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: radius.lg,
          padding: spacing.md,
          gap: spacing.md,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <BookCover title={book.title} color={book.coverColor} />
      <View style={styles.info}>
        <AppText weight="semibold" numberOfLines={2}>
          {book.title}
        </AppText>
        <AppText tone="muted" numberOfLines={1}>
          {book.author}
        </AppText>
        <AppText variant="caption" tone="muted">
          {t('book.pages', { count: book.pageCount })}
        </AppText>
      </View>
      {book.rating !== null ? (
        <View style={styles.rating} importantForAccessibility="no-hide-descendants">
          <Ionicons name="star" size={14} color={colors.accentText} />
          <AppText variant="caption" tone="accent" weight="semibold">
            {book.rating}
          </AppText>
        </View>
      ) : null}
      <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, minHeight: MIN_TOUCH_TARGET },
  info: { flex: 1, gap: 2 },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 2 },
});
