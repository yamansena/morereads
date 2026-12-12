/**
 * Kitap verisine erişim sözleşmesi.
 */
import type { Book, BookQuery, BookReview, BookStatus } from './types';

/** Kitap deposu; mock ve ileride HTTP implementasyonu bu arayüzü uygular. */
export interface BookRepository {
  /** Sorguya uyan kitapları, en son eklenen önce olacak şekilde döndürür. */
  list(query?: BookQuery): Promise<Book[]>;
  /** Kitabı kimliğiyle getirir; yoksa `null`. */
  getById(id: string): Promise<Book | null>;
  /** Okuma durumunu değiştirir ve güncel kitabı döndürür. */
  updateStatus(id: string, status: BookStatus): Promise<Book>;
  /** Puan ve notu kaydeder ve güncel kitabı döndürür. */
  saveReview(id: string, review: BookReview): Promise<Book>;
}
