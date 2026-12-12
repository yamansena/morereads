/**
 * Görsel olmadan çizilen kitap kapağı.
 *
 * Ağ bağımlılığı olmasın diye kapak, veri içindeki renk ve başlığın baş harfleriyle çizilir.
 * Yazı rengi kapak rengine göre kontrastla seçilir; böylece her kapak AA kontrastında okunur.
 */
import { StyleSheet, View } from 'react-native';
import { pickOnAccent } from '@/theme/buildTheme';
import { useTheme } from '@/theme/ThemeProvider';
import { AppText } from './AppText';

/** `BookCover` özellikleri. */
export interface BookCoverProps {
  readonly title: string;
  readonly color: string;
  readonly size?: 'small' | 'large';
  /** Ekran okuyucu etiketi; kapak dekoratifse verilmez ve öğe gizlenir. */
  readonly accessibilityLabel?: string;
}

/** Başlığın ilk iki kelimesinin baş harflerini döndürür. */
export function coverInitials(title: string): string {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toLocaleUpperCase('tr'))
    .join('');
}

const SIZES = { small: { width: 48, height: 72, font: 16 }, large: { width: 140, height: 210, font: 40 } } as const;

/** Renkli kapak. */
export function BookCover({ title, color, size = 'small', accessibilityLabel }: BookCoverProps) {
  const { radius } = useTheme();
  const dims = SIZES[size];
  return (
    <View
      accessible={Boolean(accessibilityLabel)}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
      style={[styles.cover, { width: dims.width, height: dims.height, backgroundColor: color, borderRadius: radius.sm }]}
    >
      <AppText weight="bold" style={{ color: pickOnAccent(color), fontSize: dims.font, lineHeight: dims.font * 1.2 }}>
        {coverInitials(title)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({ cover: { alignItems: 'center', justifyContent: 'center' } });
