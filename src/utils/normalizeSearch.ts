/**
 * Arama metni normalizasyonu.
 */

/**
 * Metni büyük/küçük harf ve aksan duyarsız karşılaştırma için sadeleştirir.
 *
 * Türkçede "I"nın küçüğü "ı", "İ"nin küçüğü "i"dir; varsayılan `toLowerCase` bunu yanlış yapar.
 * Önce Türkçe kurallarla küçültüp ardından aksanları atıyoruz ve "ı"yı "i"ye eşliyoruz; böylece
 * "ISTANBUL", "İstanbul" ve "istanbul" ile "Çalıkuşu" ve "calikusu" birbirini bulur.
 */
export function normalizeSearch(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ı/g, 'i')
    .trim();
}
