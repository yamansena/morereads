/**
 * Liste boş olduğunda veya içerik yokken gösterilen bilgilendirme.
 */
import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { AppText } from './AppText';
import type { IconName } from './IconButton';

/** `EmptyState` özellikleri. */
export interface EmptyStateProps {
  readonly icon: IconName;
  readonly title: string;
  readonly body?: string;
  /** İsteğe bağlı eylem (ör. Tekrar dene butonu). */
  readonly action?: ReactNode;
  readonly testID?: string;
}

/** Ortalanmış ikon, başlık ve açıklama. */
export function EmptyState({ icon, title, body, action, testID }: EmptyStateProps) {
  const { colors, spacing } = useTheme();
  return (
    <View testID={testID} style={[styles.root, { padding: spacing.xxl, gap: spacing.md }]}>
      <Ionicons name={icon} size={48} color={colors.textMuted} accessibilityElementsHidden importantForAccessibility="no" />
      <AppText variant="subtitle" weight="semibold" accessibilityRole="header" style={styles.center}>
        {title}
      </AppText>
      {body ? (
        <AppText tone="muted" style={styles.center}>
          {body}
        </AppText>
      ) : null}
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
});
