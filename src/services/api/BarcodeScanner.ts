/**
 * Barkod (ISBN) okuma sözleşmesi (ileriki faz). Bu fazda kullanılmaz.
 */

/** Barkod okuma sonucu. */
export interface BarcodeResult {
  readonly isbn: string;
}

/** Barkod okuyucu. */
export interface BarcodeScanner {
  /** Kamerayı açıp bir ISBN okur; kullanıcı iptal ederse `null`. */
  scan(): Promise<BarcodeResult | null>;
}
