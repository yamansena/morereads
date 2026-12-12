/**
 * Ekran kabı: güvenli alan boşlukları ve tema arka planı.
 */
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/ThemeProvider';

/** `Screen` özellikleri. */
export interface ScreenProps {
  readonly children: ReactNode;
  /** İçerik kaydırılabilir mi; listeler kendi kaydırmasını yaptığı için varsayılan kapalı. */
  readonly scroll?: boolean;
  /** Başlık çubuğu olan ekranlarda üst kenar zaten korunduğu için ayarlanabilir. */
  readonly edges?: readonly Edge[];
  readonly testID?: string;
}

/** Tüm ekranların kök kabı. */
export function Screen({ children, scroll = false, edges = ['left', 'right'], testID }: ScreenProps) {
  const { colors, spacing } = useTheme();
  return (
    <SafeAreaView testID={testID} edges={edges} style={[styles.root, { backgroundColor: colors.background }]}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View style={styles.root}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
