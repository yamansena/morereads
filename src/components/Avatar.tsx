/**
 * Profil fotoğrafı veya baş harfler.
 */
import { Image, StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { AppText } from './AppText';

/** Fotoğrafa uygulanacak yerel düzenlemeler (yükleme faz 3'te). */
export interface AvatarAdjustments {
  /** -50…+50; 0 değişiklik yok. */
  readonly brightness: number;
  /** Genişlik/yükseklik oranı (1 veya 0.8). */
  readonly aspectRatio: number;
}

/** `Avatar` özellikleri. */
export interface AvatarProps {
  readonly name: string;
  readonly uri: string | null;
  readonly size?: number;
  readonly adjustments?: AvatarAdjustments;
  readonly accessibilityLabel: string;
}

/**
 * Parlaklık değerini önizleme katmanına çevirir.
 *
 * Görsel piksellerine parlaklık işlenmediğinden (expo-image-manipulator desteklemiyor), artı yönde beyaz,
 * eksi yönde siyah yarı saydam bir katman bindiriyoruz. En fazla %50 opaklık, fotoğrafın tamamen
 * kaybolmasını önler.
 */
export function brightnessOverlay(value: number): { color: 'black' | 'white'; opacity: number } {
  const clamped = Math.max(-50, Math.min(50, value));
  return { color: clamped >= 0 ? 'white' : 'black', opacity: Math.abs(clamped) / 100 };
}

/** Yuvarlak (kare) veya dikdörtgen (4:5) profil görseli. */
export function Avatar({ name, uri, size = 96, adjustments, accessibilityLabel }: AvatarProps) {
  const { colors, radius } = useTheme();
  const aspectRatio = adjustments?.aspectRatio ?? 1;
  const width = size * aspectRatio;
  // Kare fotoğraf yuvarlak, 4:5 fotoğraf yuvarlatılmış dikdörtgen gösterilir ki kırpma oranı görünür olsun.
  const borderRadius = aspectRatio === 1 ? size / 2 : radius.lg;
  const overlay = brightnessOverlay(adjustments?.brightness ?? 0);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toLocaleUpperCase('tr'))
    .join('');
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={[styles.root, { width, height: size, borderRadius, backgroundColor: colors.accent }]}
    >
      {uri ? (
        <>
          <Image testID="avatar-image" source={{ uri }} style={StyleSheet.absoluteFill} resizeMode="cover" />
          {overlay.opacity > 0 ? (
            <View
              testID="brightness-overlay"
              style={[StyleSheet.absoluteFill, { backgroundColor: overlay.color, opacity: overlay.opacity }]}
            />
          ) : null}
        </>
      ) : (
        <AppText tone="onAccent" weight="bold" style={{ fontSize: size * 0.36, lineHeight: size * 0.44 }}>
          {initials}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
});
