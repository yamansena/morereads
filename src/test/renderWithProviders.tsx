/**
 * Testler için tüm sağlayıcılarla sarılmış render yardımcıları.
 */
import type { ReactElement, ReactNode } from 'react';
import { QueryClient } from '@tanstack/react-query';
import { render } from '@testing-library/react-native';
import { AppProviders } from '@/providers/AppProviders';
import type { Services } from '@/services/api';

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
    <AppProviders services={services} queryClient={createTestQueryClient()} initialMetrics={TEST_SAFE_AREA_METRICS}>
      {children}
    </AppProviders>
  );
}

/** Bileşeni test sağlayıcılarıyla render eder. */
export function renderWithProviders(ui: ReactElement, services?: Services) {
  return render(ui, { wrapper: ({ children }) => <TestProviders services={services}>{children}</TestProviders> });
}
