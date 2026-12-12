/**
 * Kimlik doğrulama sözleşmesi (faz 3). Bu fazda arayüzde kullanılmaz; yalnızca mock ile karşılanır.
 */

/** Oturum bilgisi. */
export interface AuthSession {
  readonly userId: string;
  readonly token: string;
}

/** Kimlik doğrulama servisi. */
export interface AuthService {
  /** Mevcut oturumu döndürür; yoksa `null`. */
  getSession(): Promise<AuthSession | null>;
  /** E-posta ve parola ile oturum açar. */
  signIn(email: string, password: string): Promise<AuthSession>;
  /** Oturumu kapatır. */
  signOut(): Promise<void>;
}
