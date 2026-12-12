/**
 * Uygulamanın tüm kök sağlayıcıları tek yerde.
 *
 * Kök düzen ve testler aynı sağlayıcı ağacını kullanır; böylece testler gerçek uygulamadaki
 * sıralamayı (servisler → sorgu → tercihler → tema) birebir yansıtır.
 */
import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider, type Metrics } from 'react-native-safe-area-context';
import { PreferencesProvider } from '@/features/settings/PreferencesProvider';
import { ProfilePhotoProvider } from '@/features/profile/ProfilePhotoProvider';
import { ServicesProvider } from '@/services/api/ServicesProvider';
import { createMockServices } from '@/services/api/mock';
import { MOCK_DELAY_MS, QUERY_RETRY } from '@/services/api/config';
import type { Services } from '@/services/api';
import { ThemeProvider } from '@/theme/ThemeProvider';

/** `AppProviders` özellikleri. */
export interface AppProvidersProps {
  readonly children: ReactNode;
  /** Verilmezse mock servisler kullanılır (faz 3'te HTTP implementasyonu buradan verilecek). */
  readonly services?: Services;
  readonly queryClient?: QueryClient;
  /** Testlerde safe-area ölçüleri. */
  readonly initialMetrics?: Metrics;
}

/** Kök sağlayıcı ağacı. */
export function AppProviders({ children, services, queryClient, initialMetrics }: AppProvidersProps) {
  // useState başlatıcısı, yeniden render'larda servislerin ve önbelleğin sıfırlanmasını önler.
  const [resolvedServices] = useState(() => services ?? createMockServices({ delayMs: MOCK_DELAY_MS }));
  const [resolvedClient] = useState(
    () => queryClient ?? new QueryClient({ defaultOptions: { queries: { retry: QUERY_RETRY } } }),
  );
  return (
    <SafeAreaProvider initialMetrics={initialMetrics}>
      <ServicesProvider services={resolvedServices}>
        <QueryClientProvider client={resolvedClient}>
          <PreferencesProvider>
            <ThemeProvider>
              <ProfilePhotoProvider>{children}</ProfilePhotoProvider>
            </ThemeProvider>
          </PreferencesProvider>
        </QueryClientProvider>
      </ServicesProvider>
    </SafeAreaProvider>
  );
}
