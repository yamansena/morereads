import { contrastRatio, WCAG_AA_NORMAL } from './contrast';
import { buildTheme } from './buildTheme';
import { ACCENTS } from './palette';
import type { ColorScheme } from './tokens';

const schemes: ColorScheme[] = ['light', 'dark'];

describe('contrastRatio', () => {
  it('siyah/beyaz için 21:1 verir', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
  });
  it('aynı renk için 1:1 verir', () => {
    expect(contrastRatio('#2563EB', '#2563EB')).toBeCloseTo(1, 5);
  });
});

describe('buildTheme kontrast garantisi (WCAG AA)', () => {
  const cases = schemes.flatMap((scheme) => ACCENTS.map((accent) => [scheme, accent.id] as const));

  it.each(cases)('%s tema + %s vurgu: tüm metin çiftleri ≥ 4.5', (scheme, accentId) => {
    const { colors } = buildTheme(scheme, accentId);
    const pairs: [string, string, string][] = [
      ['text/background', colors.text, colors.background],
      ['text/surface', colors.text, colors.surface],
      ['textMuted/background', colors.textMuted, colors.background],
      ['textMuted/surface', colors.textMuted, colors.surface],
      ['danger/background', colors.danger, colors.background],
      ['danger/surface', colors.danger, colors.surface],
      ['onAccent/accent', colors.onAccent, colors.accent],
      ['accentText/background', colors.accentText, colors.background],
      ['accentText/surface', colors.accentText, colors.surface],
    ];
    for (const [name, fg, bg] of pairs) {
      // Hangi çiftin düştüğünü görebilmek için adı da karşılaştırmaya katıyoruz.
      expect({ name, ratio: contrastRatio(fg, bg) >= WCAG_AA_NORMAL }).toEqual({ name, ratio: true });
    }
  });

  it('vurgu tokenı seçilen ham rengi aynen taşır', () => {
    for (const accent of ACCENTS) {
      expect(buildTheme('light', accent.id).colors.accent).toBe(accent.hex);
    }
  });

  it('Kehribar butonunda koyu, İndigo butonunda beyaz yazı kullanır', () => {
    expect(buildTheme('light', 'amber').colors.onAccent).toBe('#0F172A');
    expect(buildTheme('light', 'indigo').colors.onAccent).toBe('#FFFFFF');
  });

  it('zaten yeterli kontrastı olan rengi değiştirmez', () => {
    // İndigo açık arka planda 7.9:1, ayarlama gerekmez.
    expect(buildTheme('light', 'indigo').colors.accentText).toBe('#4338CA');
  });
});
