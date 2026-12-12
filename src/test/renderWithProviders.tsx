/**
 * Testler için tüm sağlayıcılarla sarılmış render yardımcıları.
 */
import type { ReactElement, ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { render } from '@testing-library/react-native';
import { PreferencesProvider } from '@/features/settings/PreferencesProvider';
import { ServicesProvider } from '@/services/api/ServicesProvider';
import { createMockServices } from '@/services/api/mock';
import type { Services } from '@/services/api';
import { ThemeProvider } from '@/theme/ThemeProvider';

/** Testlerde yeniden deneme kapalı Query istemcisi; hata durumları hemen görünsün. */
export function createTestQueryClient(): QueryClient {
  return new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity }, mutations: { retry: false } } });
}

/** Testlerde safe-area ölçüleri için sabit değerler. */
export const TEST_SAFE_AREA_METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

/** Uygulamanın kök sağlayıcılarının test sürümü. */
export function TestProviders({ children, services }: { children: ReactNode; services?: Services }) {
  return (
    <SafeAreaProvider initialMetrics={TEST_SAFE_AREA_METRICS}>
      <ServicesProvider services={services ?? createMockServices()}>
        <QueryClientProvider client={createTestQueryClient()}>
          <PreferencesProvider>
            <ThemeProvider>{children}</ThemeProvider>
          </PreferencesProvider>
        </QueryClientProvider>
      </ServicesProvider>
    </SafeAreaProvider>
  );
}

/** Bileşeni test sağlayıcılarıyla render eder. */
export function renderWithProviders(ui: ReactElement, services?: Services) {
  return render(ui, { wrapper: ({ children }) => <TestProviders services={services}>{children}</TestProviders> });
}
