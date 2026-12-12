/**
 * Kitap için puan ve not formu (sahte kayıt: mock servise yazılır).
 */
import { useState } from 'react';
import { TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { RatingInput } from '@/components/RatingInput';
import { useSaveReview } from '@/hooks/useBooks';
import type { Book } from '@/services/api';
import { useTheme } from '@/theme/ThemeProvider';

/** `ReviewForm` özellikleri. */
export interface ReviewFormProps {
  readonly book: Book;
}

/** Puan ve not alanları ile kaydet butonu. */
export function ReviewForm({ book }: ReviewFormProps) {
  const { t } = useTranslation();
  const { colors, spacing, radius, fontSize } = useTheme();
  const [rating, setRating] = useState<number | null>(book.rating);
  const [note, setNote] = useState(book.note);
  const save = useSaveReview(book.id);
  // Kaydedildi mesajı yalnızca son kayıttan sonra değişiklik yapılmadıysa gösterilir; aksi halde yanıltıcı olur.
  const dirty = rating !== book.rating || note !== book.note;

  return (
    <Card style={{ gap: spacing.md }}>
      <AppText variant="subtitle" weight="semibold" accessibilityRole="header">
        {t('book.ratingLabel')}
      </AppText>
      <RatingInput value={rating} onChange={setRating} />
      <AppText variant="subtitle" weight="semibold" accessibilityRole="header">
        {t('book.noteLabel')}
      </AppText>
      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder={t('book.notePlaceholder')}
        placeholderTextColor={colors.textMuted}
        accessibilityLabel={t('book.noteLabel')}
        multiline
        textAlignVertical="top"
        style={{
          minHeight: 120,
          color: colors.text,
          fontSize: fontSize.body,
          borderColor: colors.border,
          borderWidth: 1,
          borderRadius: radius.md,
          padding: spacing.md,
          backgroundColor: colors.background,
        }}
      />
      <Button
        label={t('book.saveReview')}
        loading={save.isPending}
        disabled={!dirty}
        onPress={() => save.mutate({ rating, note })}
      />
      {save.isSuccess && !dirty ? (
        <AppText tone="accent" weight="semibold" accessibilityLiveRegion="polite">
          {t('book.saved')}
        </AppText>
      ) : null}
      {save.isError ? (
        <AppText tone="danger" accessibilityLiveRegion="assertive">
          {t('book.saveError')}
        </AppText>
      ) : null}
    </Card>
  );
}
