/**
 * Kitap verisi için TanStack Query kancaları.
 */
import { useMutation, useQuery, useQueryClient, type UseQueryOptions } from '@tanstack/react-query';
import { useServices } from '@/services/api/ServicesProvider';
import type { Book, BookQuery, BookReview, BookStatus } from '@/services/api';
import { queryKeys } from './queryKeys';

/** `useBooks` için ek seçenekler (ör. aramada önceki sonucu korumak için `placeholderData`). */
export type UseBooksOptions = Pick<UseQueryOptions<Book[]>, 'placeholderData' | 'enabled'>;

/** Sorguya uyan kitap listesini getirir. */
export function useBooks(query: BookQuery, options: UseBooksOptions = {}) {
  const { books } = useServices();
  return useQuery({
    queryKey: queryKeys.bookList(query),
    queryFn: () => books.list(query),
    ...options,
  });
}

/** Tek bir kitabı getirir; bulunamazsa veri `null` olur. */
export function useBook(id: string) {
  const { books } = useServices();
  return useQuery({
    queryKey: queryKeys.book(id),
    queryFn: () => books.getById(id),
  });
}

/** Kitap güncellemesi sonrası önbelleği günceller. */
function useSyncBookCache() {
  const queryClient = useQueryClient();
  return (book: Book) => {
    // Detay önbelleği hemen yazılır ki ekran yeniden yükleme göstermesin; listeler ise
    // durum değişince başka sekmeye taşınabildiğinden tamamen geçersiz kılınır.
    queryClient.setQueryData(queryKeys.book(book.id), book);
    void queryClient.invalidateQueries({ queryKey: [...queryKeys.books, 'list'] });
  };
}

/** Kitabın okuma durumunu değiştirir. */
export function useUpdateBookStatus(id: string) {
  const { books } = useServices();
  const sync = useSyncBookCache();
  return useMutation({
    mutationFn: (status: BookStatus) => books.updateStatus(id, status),
    onSuccess: sync,
  });
}

/** Kitabın puanını ve notunu kaydeder. */
export function useSaveReview(id: string) {
  const { books } = useServices();
  const sync = useSyncBookCache();
  return useMutation({
    mutationFn: (review: BookReview) => books.saveReview(id, review),
    onSuccess: sync,
  });
}
