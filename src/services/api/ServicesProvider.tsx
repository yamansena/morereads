/**
 * Servis implementasyonlarını React ağacına enjekte eden context.
 *
 * Faz 3'te yalnızca burada verilen `services` değeri HTTP implementasyonuyla değiştirilecek.
 */
import { createContext, useContext, type ReactNode } from 'react';
import type { Services } from './index';

const ServicesContext = createContext<Services | null>(null);

/** `ServicesProvider` özellikleri. */
export interface ServicesProviderProps {
  readonly services: Services;
  readonly children: ReactNode;
}

/** Servisleri sağlar. */
export function ServicesProvider({ services, children }: ServicesProviderProps) {
  return <ServicesContext.Provider value={services}>{children}</ServicesContext.Provider>;
}

/** Sağlanan servisleri döndürür. */
export function useServices(): Services {
  const services = useContext(ServicesContext);
  if (!services) {
    throw new Error('useServices, ServicesProvider içinde kullanılmalı.');
  }
  return services;
}
