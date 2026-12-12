/**
 * Bu fazda arayüzde kullanılmayan servislerin (kimlik doğrulama, barkod, OCR) mock'ları.
 * Faz 3'e kadar sözleşmenin derlenebilir ve test edilebilir kalmasını sağlarlar.
 */
import type { AuthService, AuthSession } from '../AuthService';
import type { BarcodeResult, BarcodeScanner } from '../BarcodeScanner';
import type { OcrService } from '../OcrService';
import { MOCK_USER } from '@/data/mocks/user';

/** Her zaman mock kullanıcıyla oturum açık sayan kimlik doğrulama servisi. */
export class MockAuthService implements AuthService {
  private session: AuthSession | null = { userId: MOCK_USER.id, token: 'mock-token' };

  async getSession(): Promise<AuthSession | null> {
    return this.session;
  }

  async signIn(): Promise<AuthSession> {
    this.session = { userId: MOCK_USER.id, token: 'mock-token' };
    return this.session;
  }

  async signOut(): Promise<void> {
    this.session = null;
  }
}

/** Sabit bir ISBN döndüren barkod okuyucu. */
export class MockBarcodeScanner implements BarcodeScanner {
  async scan(): Promise<BarcodeResult | null> {
    return { isbn: '9789750719387' };
  }
}

/** Boş metin döndüren OCR servisi. */
export class MockOcrService implements OcrService {
  async recognizeText(): Promise<string> {
    return '';
  }
}
