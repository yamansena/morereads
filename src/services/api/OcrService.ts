/**
 * Kitap sayfasından metin tanıma (OCR) sözleşmesi (ileriki faz). Bu fazda kullanılmaz.
 */

/** OCR servisi. */
export interface OcrService {
  /** Görseldeki metni çıkarır. */
  recognizeText(imageUri: string): Promise<string>;
}
