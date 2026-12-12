/**
 * `UserRepository` için sahte implementasyon.
 */
import { MOCK_USER } from '@/data/mocks/user';
import type { UserRepository } from '../UserRepository';
import type { User } from '../types';
import { delay } from './delay';

/** Sabit mock kullanıcıyı döndüren depo. */
export class MockUserRepository implements UserRepository {
  constructor(
    private readonly delayMs = 0,
    private readonly user: User = MOCK_USER,
  ) {}

  async getCurrentUser(): Promise<User> {
    await delay(this.delayMs);
    return { ...this.user };
  }
}
