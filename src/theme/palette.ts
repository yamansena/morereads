/**
 * Vurgu rengi paleti.
 *
 * Kullanıcının Ayarlar ekranından seçebileceği renkler burada tek yerde tanımlanır.
 * Renk adları i18n dosyalarındaki `accents.<id>` anahtarlarından okunur; burada yalnızca kimlik ve hex tutulur.
 */

/** Seçilebilir vurgu renklerinin kimlikleri. */
export type AccentId =
  | 'ocean'
  | 'forest'
  | 'coral'
  | 'rose'
  | 'purple'
  | 'amber'
  | 'teal'
  | 'indigo';

/** Paletteki tek bir vurgu rengi. */
export interface AccentDefinition {
  /** Kalıcı kimlik; AsyncStorage'da bu değer saklanır. */
  readonly id: AccentId;
  /** Kullanıcının seçtiği ham renk (dolgu olarak kullanılır). */
  readonly hex: string;
}

/** Varsayılan vurgu rengi: Okyanus Mavisi. */
export const DEFAULT_ACCENT_ID: AccentId = 'ocean';

/** Ayarlar ekranında gösterilen sırayla vurgu renkleri. */
export const ACCENTS: readonly AccentDefinition[] = [
  { id: 'ocean', hex: '#2563EB' },
  { id: 'forest', hex: '#16A34A' },
  { id: 'coral', hex: '#F97316' },
  { id: 'rose', hex: '#EC4899' },
  { id: 'purple', hex: '#7C3AED' },
  { id: 'amber', hex: '#F59E0B' },
  { id: 'teal', hex: '#14B8A6' },
  { id: 'indigo', hex: '#4338CA' },
] as const;

/**
 * Verilen değerin geçerli bir vurgu kimliği olup olmadığını kontrol eder.
 * Depodan okunan veri güvenilmez olduğu için tip daraltma burada yapılır.
 */
export function isAccentId(value: unknown): value is AccentId {
  return typeof value === 'string' && ACCENTS.some((accent) => accent.id === value);
}

/** Kimliğe karşılık gelen vurgu tanımını döndürür; bilinmeyen kimlikte varsayılana düşer. */
export function getAccent(id: AccentId): AccentDefinition {
  // ACCENTS her AccentId'yi içerdiğinden find sonucu boş dönemez; yine de güvenli varsayılan veriyoruz.
  return ACCENTS.find((accent) => accent.id === id) ?? (ACCENTS[0] as AccentDefinition);
}
