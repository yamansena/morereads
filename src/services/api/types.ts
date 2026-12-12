/**
 * Servis katmanının alan modelleri.
 *
 * Bu tipler gelecekteki backend sözleşmesinin taslağıdır; ekranlar yalnızca bu tipleri bilir.
 */

/** Kitabın okuma durumu. */
export type BookStatus = 'toRead' | 'reading' | 'read';

/** Kütüphane sekmelerindeki sırayla durumlar. */
export const BOOK_STATUSES: readonly BookStatus[] = ['toRead', 'reading', 'read'];

/** Kullanıcının kütüphanesindeki bir kitap. */
export interface Book {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly pageCount: number;
  readonly status: BookStatus;
  /** 1–5 arası puan; puanlanmamışsa `null`. */
  readonly rating: number | null;
  readonly note: string;
  /** Kütüphaneye eklenme zamanı (ISO 8601). */
  readonly addedAt: string;
  /** Görsel kapak yokken çizilen kapağın arka plan rengi. */
  readonly coverColor: string;
  /** Faz 3'te gelecek gerçek kapak görseli. */
  readonly coverUrl?: string;
}

/** Kitap listesi sorgusu. */
export interface BookQuery {
  readonly status?: BookStatus;
  readonly search?: string;
}

/** Kitap puanı ve notu. */
export interface BookReview {
  readonly rating: number | null;
  readonly note: string;
}

/** Oturumdaki kullanıcı. */
export interface User {
  readonly id: string;
  readonly name: string;
  readonly bio: string;
  /** Profil fotoğrafı; yoksa baş harfler gösterilir. */
  readonly avatarUri: string | null;
}

/** Puan için izin verilen en düşük ve en yüksek değer. */
export const RATING_MIN = 1;
export const RATING_MAX = 5;

/** Servis katmanında doğrulama veya bulunamama hataları. */
export class ServiceError extends Error {
  constructor(
    public readonly code: 'not_found' | 'invalid_input' | 'not_implemented',
    message: string,
  ) {
    super(message);
    this.name = 'ServiceError';
  }
}
