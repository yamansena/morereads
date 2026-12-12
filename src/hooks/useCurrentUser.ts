/**
 * Oturumdaki kullanıcıyı getiren kanca.
 */
import { useQuery } from '@tanstack/react-query';
import { useServices } from '@/services/api/ServicesProvider';
import { queryKeys } from './queryKeys';

/** Mevcut kullanıcıyı getirir. */
export function useCurrentUser() {
  const { users } = useServices();
  return useQuery({ queryKey: queryKeys.currentUser, queryFn: () => users.getCurrentUser() });
}
