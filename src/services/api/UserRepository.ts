/**
 * Kullanıcı verisine erişim sözleşmesi.
 */
import type { User } from './types';

/** Kullanıcı deposu. */
export interface UserRepository {
  /** Oturumdaki kullanıcıyı döndürür. */
  getCurrentUser(): Promise<User>;
}
