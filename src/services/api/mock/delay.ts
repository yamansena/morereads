/**
 * Ağ gecikmesini taklit eden yardımcı.
 */

/** Verilen süre kadar bekler; 0 ise beklemeden çözülür (testlerde zamanlayıcı gerekmesin diye). */
export function delay(ms: number): Promise<void> {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, ms));
}
