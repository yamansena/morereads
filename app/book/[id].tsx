/**
 * Kitap detayı rotası.
 */
import { useLocalSearchParams } from 'expo-router';
import { BookDetailScreen } from '@/features/book/BookDetailScreen';

/** URL'deki kitap kimliğini okuyup detay ekranını gösterir. */
export default function BookRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <BookDetailScreen bookId={id} />;
}
