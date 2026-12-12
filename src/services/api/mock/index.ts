/**
 * Mock servis kümesini oluşturan fabrika.
 */
import type { Services } from '../index';
import { MockBookRepository, type MockRepositoryOptions } from './MockBookRepository';
import { MockAuthService, MockBarcodeScanner, MockOcrService } from './MockPlaceholderServices';
import { MockUserRepository } from './MockUserRepository';

export { MockBookRepository } from './MockBookRepository';
export { MockUserRepository } from './MockUserRepository';

/** Tüm servislerin mock implementasyonlarını oluşturur. */
export function createMockServices(options: MockRepositoryOptions = {}): Services {
  return {
    books: new MockBookRepository(options),
    users: new MockUserRepository(options.delayMs),
    auth: new MockAuthService(),
    barcode: new MockBarcodeScanner(),
    ocr: new MockOcrService(),
  };
}
