/**
 * Servis katmanının dışa açık yüzü.
 */
import type { AuthService } from './AuthService';
import type { BarcodeScanner } from './BarcodeScanner';
import type { BookRepository } from './BookRepository';
import type { OcrService } from './OcrService';
import type { UserRepository } from './UserRepository';

export * from './types';
export type { AuthService, AuthSession } from './AuthService';
export type { BarcodeResult, BarcodeScanner } from './BarcodeScanner';
export type { BookRepository } from './BookRepository';
export type { OcrService } from './OcrService';
export type { UserRepository } from './UserRepository';

/** Uygulamanın kullandığı tüm servislerin kümesi. */
export interface Services {
  readonly books: BookRepository;
  readonly users: UserRepository;
  readonly auth: AuthService;
  readonly barcode: BarcodeScanner;
  readonly ocr: OcrService;
}
