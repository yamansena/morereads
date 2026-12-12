/**
 * WCAG 2.x kontrast hesapları ve renk dönüşümleri.
 *
 * Kullanıcı vurgu rengini serbestçe seçebildiği için kontrast çalışma zamanında hesaplanır;
 * böylece her vurgu/tema kombinasyonu için AA (4.5:1) garanti altına alınır.
 */

/** WCAG AA normal metin için en düşük kontrast oranı. */
export const WCAG_AA_NORMAL = 4.5;

interface Rgb {
  r: number;
  g: number;
  b: number;
}

/** `#RRGGBB` biçimindeki rengi 0–255 aralığında RGB'ye çevirir. */
export function hexToRgb(hex: string): Rgb {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match || match[1] === undefined) {
    throw new Error(`Geçersiz hex renk: ${hex}`);
  }
  const value = parseInt(match[1], 16);
  return { r: (value >> 16) & 0xff, g: (value >> 8) & 0xff, b: value & 0xff };
}

/** RGB değerini `#RRGGBB` biçimine çevirir. */
export function rgbToHex({ r, g, b }: Rgb): string {
  const toHex = (n: number): string => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

/** WCAG tanımına göre göreli parlaklık (0–1). */
export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  // sRGB gama düzeltmesi: insan gözü parlaklığı doğrusal algılamadığı için kanallar önce doğrusallaştırılır.
  const linear = [r, g, b].map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const [lr = 0, lg = 0, lb = 0] = linear;
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

/** İki renk arasındaki kontrast oranı (1–21). Sıra önemsizdir. */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const lighter = Math.max(la, lb);
  const darker = Math.min(la, lb);
  return (lighter + 0.05) / (darker + 0.05);
}

interface Hsl {
  h: number;
  s: number;
  l: number;
}

/** Hex rengi HSL'e çevirir (h: 0–360, s/l: 0–1). */
export function hexToHsl(hex: string): Hsl {
  const { r, g, b } = hexToRgb(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) {
    return { h: 0, s: 0, l };
  }
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === rn) {
    h = (gn - bn) / d + (gn < bn ? 6 : 0);
  } else if (max === gn) {
    h = (bn - rn) / d + 2;
  } else {
    h = (rn - gn) / d + 4;
  }
  return { h: h * 60, s, l };
}

/** HSL rengini hex'e çevirir. */
export function hslToHex({ h, s, l }: Hsl): string {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let rgb: [number, number, number];
  if (h < 60) rgb = [c, x, 0];
  else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x];
  else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  return rgbToHex({ r: (rgb[0] + m) * 255, g: (rgb[1] + m) * 255, b: (rgb[2] + m) * 255 });
}

/**
 * Rengin tonunu koruyarak açıklığını, verilen tüm arka planlara karşı hedef kontrasta ulaşana kadar ayarlar.
 *
 * Açık temada koyulaştırır, koyu temada açar. Ton sabit kaldığı için kullanıcı seçtiği rengi
 * tanımaya devam eder; yalnızca okunabilirlik için açıklık değişir.
 *
 * @param hex Başlangıç rengi.
 * @param backgrounds Kontrastın sağlanması gereken arka planlar.
 * @param direction `darken` veya `lighten`.
 * @param target Hedef oran (varsayılan WCAG AA).
 */
export function adjustForContrast(
  hex: string,
  backgrounds: readonly string[],
  direction: 'darken' | 'lighten',
  target: number = WCAG_AA_NORMAL,
): string {
  const meetsTarget = (candidate: string): boolean =>
    backgrounds.every((bg) => contrastRatio(candidate, bg) >= target);

  if (meetsTarget(hex)) {
    return hex;
  }
  const hsl = hexToHsl(hex);
  const step = direction === 'darken' ? -0.01 : 0.01;
  // 1'lik adımlarla ilerliyoruz: hex'e yuvarlama nedeniyle ikili arama bazen sınırda AA'nın altında kalıyordu.
  for (let l = hsl.l + step; l >= 0 && l <= 1; l += step) {
    const candidate = hslToHex({ ...hsl, l });
    if (meetsTarget(candidate)) {
      return candidate;
    }
  }
  // Ton ne olursa olsun siyah/beyaz her zaman hedefi karşılar; döngüden çıkılırsa uç değere düşeriz.
  return direction === 'darken' ? '#000000' : '#FFFFFF';
}
