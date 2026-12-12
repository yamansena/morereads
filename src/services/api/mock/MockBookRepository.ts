/**
 * `BookRepository` için bellek içi sahte implementasyon.
 *
 * Değişiklikler yalnızca bu örneğin belleğinde tutulur; uygulama yeniden açılınca sıfırlanır (bilinçli kısıt, bkz. ADR 0002).
 */
import { MOCK_BOOKS } from '@/data/mocks/books';
import { normalizeSearch } from '@/utils/normalizeSearch';
import type { BookRepository } from '../BookRepository';
import {
  RATING_MAX,
  RATING_MIN,
  ServiceError,
  type Book,
  type BookQuery,
  type BookReview,
  type BookStatus,
} from '../types';
import { delay } from './delay';

/** Mock repository seçenekleri. */
export interface MockRepositoryOptions {
  /** Yapay gecikme (ms). Uygulamada yükleme durumlarını görünür kılmak için, testlerde 0. */
  readonly delayMs?: number;
  /** Başlangıç verisi; testlerde boş kütüphane gibi senaryolar için değiştirilebilir. */
  readonly seed?: readonly Book[];
}

/** Bellek içi kitap deposu. */
export class MockBookRepository implements BookRepository {
  private books: Book[];
  private readonly delayMs: number;

  constructor({ delayMs = 0, seed = MOCK_BOOKS }: MockRepositoryOptions = {}) {
    // Kopya alıyoruz ki bir testteki değişiklik paylaşılan mock veriyi bozmasın.
    this.books = seed.map((book) => ({ ...book }));
    this.delayMs = delayMs;
  }

  async list(query: BookQuery = {}): Promise<Book[]> {
    await delay(this.delayMs);
    const term = query.search ? normalizeSearch(query.search) : '';
    return this.books
      .filter((book) => (query.status ? book.status === query.status : true))
      .filter((book) =>
        term ? normalizeSearch(`${book.title} ${book.author}`).includes(term) : true,
      )
      .sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  }

  async getById(id: string): Promise<Book | null> {
    await delay(this.delayMs);
    return this.books.find((book) => book.id === id) ?? null;
  }

  async updateStatus(id: string, status: BookStatus): Promise<Book> {
    await delay(this.delayMs);
    return this.patch(id, { status });
  }

  async saveReview(id: string, review: BookReview): Promise<Book> {
    await delay(this.delayMs);
    const { rating } = review;
    if (rating !== null && (!Number.isInteger(rating) || rating < RATING_MIN || rating > RATING_MAX)) {
      throw new ServiceError('invalid_input', `Puan ${RATING_MIN}-${RATING_MAX} arasında olmalı.`);
    }
    return this.patch(id, { rating, note: review.note });
  }

  private patch(id: string, changes: Partial<Book>): Book {
    const index = this.books.findIndex((book) => book.id === id);
    const current = this.books[index];
    if (!current) {
      throw new ServiceError('not_found', `Kitap bulunamadı: ${id}`);
    }
    const updated: Book = { ...current, ...changes };
    this.books[index] = updated;
    return updated;
  }
}
