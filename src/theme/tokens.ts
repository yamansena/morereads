/**
 * Nötr tasarım token'ları ve ölçek değerleri.
 *
 * Açık ve koyu tema için arka plan, yüzey, metin, kenarlık renkleri burada sabittir.
 * Vurguya bağlı token'lar `buildTheme` içinde türetilir.
 */

/** Renk şeması. */
export type ColorScheme = 'light' | 'dark';

/** Vurgudan bağımsız renk token'ları. */
export interface NeutralColors {
  readonly background: string;
  readonly surface: string;
  readonly text: string;
  readonly textMuted: string;
  readonly border: string;
  readonly danger: string;
  /** Kapak/fotoğraf üzerinde koyulaştırma katmanı. */
  readonly scrim: string;
}

/** Şemaya göre nötr renkler. */
export const NEUTRALS: Readonly<Record<ColorScheme, NeutralColors>> = {
  light: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#0F172A',
    textMuted: '#475569',
    border: '#CBD5E1',
    danger: '#B91C1C',
    scrim: '#000000',
  },
  dark: {
    background: '#0F172A',
    surface: '#1E293B',
    text: '#F1F5F9',
    textMuted: '#94A3B8',
    border: '#334155',
    danger: '#F87171',
    scrim: '#000000',
  },
};

/** Vurgu dolgusu üzerindeki metin için aday renkler (beyaz veya koyu lacivert). */
export const ON_ACCENT_CANDIDATES = { light: '#FFFFFF', dark: '#0F172A' } as const;

/** 4 pt tabanlı boşluk ölçeği. */
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

/** Köşe yuvarlaklıkları. */
export const radius = { sm: 6, md: 10, lg: 16, pill: 999 } as const;

/** Yazı boyutları. */
export const fontSize = { caption: 12, body: 15, subtitle: 17, title: 22, display: 28 } as const;

/** Apple HIG ve Material yönergelerinin önerdiği en küçük dokunma alanı (pt). */
export const MIN_TOUCH_TARGET = 44;
