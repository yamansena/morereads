/**
 * TanStack Query anahtarları. Tek yerde tutulur ki geçersiz kılma (invalidate) her yerde tutarlı olsun.
 */
import type { BookQuery } from '@/services/api';

/** Sorgu anahtarı üreticileri. */
export const queryKeys = {
  books: ['books'] as const,
  bookList: (query: BookQuery) => ['books', 'list', query] as const,
  book: (id: string) => ['books', 'detail', id] as const,
  currentUser: ['user', 'current'] as const,
};
