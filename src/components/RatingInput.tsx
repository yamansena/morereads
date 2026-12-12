/**
 * 1–5 yıldızlı puan seçici.
 */
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { RATING_MAX } from '@/services/api';
import { IconButton } from './IconButton';

/** `RatingInput` özellikleri. */
export interface RatingInputProps {
  readonly value: number | null;
  readonly onChange: (value: number | null) => void;
}

/** Seçili yıldıza tekrar dokunmak puanı temizler; yanlışlıkla verilen puanı geri almanın en kısa yolu bu. */
export function RatingInput({ value, onChange }: RatingInputProps) {
  const { t } = useTranslation();
  const stars = Array.from({ length: RATING_MAX }, (_, i) => i + 1);
  return (
    <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabel={t('book.ratingLabel')}>
      {stars.map((star) => {
        const filled = value !== null && star <= value;
        const isCurrent = value === star;
        return (
          <IconButton
            key={star}
            icon={filled ? 'star' : 'star-outline'}
            tone={filled ? 'accent' : 'muted'}
            size={30}
            selected={isCurrent}
            accessibilityLabel={isCurrent ? t('book.clearRating') : t('book.rateStars', { count: star })}
            onPress={() => onChange(isCurrent ? null : star)}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row' } });
