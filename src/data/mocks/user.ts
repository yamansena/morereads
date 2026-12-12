/**
 * Sahte oturum kullanıcısı. Ad ve biyografi kullanıcının kendi girdiği içerik olduğundan çeviri dosyasında değildir.
 */
import type { User } from '@/services/api/types';

/** Mock kullanıcı. */
export const MOCK_USER: User = {
  id: 'u01',
  name: 'Deniz Yılmaz',
  bio: 'Klasikler, bilimkurgu ve iyi bir kahve. Yılda 30 kitap hedefliyorum.',
  avatarUri: null,
};
