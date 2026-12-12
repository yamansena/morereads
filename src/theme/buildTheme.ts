/**
 * Renk şeması ve vurgu kimliğinden eksiksiz tema nesnesi üreten saf fonksiyon.
 *
 * Saf tutulması, tüm vurgu × şema kombinasyonlarının React olmadan birim testlenebilmesini sağlar.
 */
import { adjustForContrast, contrastRatio } from './contrast';
import { getAccent, type AccentId } from './palette';
import {
  fontSize,
  NEUTRALS,
  ON_ACCENT_CANDIDATES,
  radius,
  spacing,
  type ColorScheme,
  type NeutralColors,
} from './tokens';

/** Bileşenlerin okuduğu tüm renk token'ları. */
export interface ThemeColors extends NeutralColors {
  /** Kullanıcının seçtiği ham vurgu rengi; dolgu ve işaretler için. */
  readonly accent: string;
  /** Vurgu dolgusu üzerindeki metin/ikon rengi. */
  readonly onAccent: string;
  /** Vurgunun metin olarak kullanıldığı yerler için kontrastı ayarlanmış sürümü. */
  readonly accentText: string;
}

/** Uygulamanın tema nesnesi. */
export interface Theme {
  readonly scheme: ColorScheme;
  readonly accentId: AccentId;
  readonly colors: ThemeColors;
  readonly spacing: typeof spacing;
  readonly radius: typeof radius;
  readonly fontSize: typeof fontSize;
}

/** Vurgu dolgusu için beyaz ve koyu aday arasından kontrastı yüksek olanı seçer. */
export function pickOnAccent(accentHex: string): string {
  const onLight = contrastRatio(accentHex, ON_ACCENT_CANDIDATES.light);
  const onDark = contrastRatio(accentHex, ON_ACCENT_CANDIDATES.dark);
  return onLight >= onDark ? ON_ACCENT_CANDIDATES.light : ON_ACCENT_CANDIDATES.dark;
}

/**
 * Tema nesnesini oluşturur.
 *
 * @param scheme Uygulanacak renk şeması (Sistem modu çağıran tarafta çözülür).
 * @param accentId Kullanıcının seçtiği vurgu.
 */
export function buildTheme(scheme: ColorScheme, accentId: AccentId): Theme {
  const neutrals = NEUTRALS[scheme];
  const accent = getAccent(accentId).hex;
  const accentText = adjustForContrast(
    accent,
    [neutrals.background, neutrals.surface],
    scheme === 'light' ? 'darken' : 'lighten',
  );
  return {
    scheme,
    accentId,
    colors: { ...neutrals, accent, onAccent: pickOnAccent(accent), accentText },
    spacing,
    radius,
    fontSize,
  };
}
