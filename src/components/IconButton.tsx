/**
 * Yalnızca ikondan oluşan dokunulabilir buton.
 */
import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { MIN_TOUCH_TARGET } from '@/theme/tokens';

/** Ionicons ikon adları. */
export type IconName = ComponentProps<typeof Ionicons>['name'];

/** `IconButton` özellikleri. */
export interface IconButtonProps {
  readonly icon: IconName;
  /** İkon görsel olduğu için ekran okuyucu etiketi zorunludur. */
  readonly accessibilityLabel: string;
  readonly onPress: () => void;
  readonly tone?: 'default' | 'accent' | 'muted';
  readonly size?: number;
  readonly selected?: boolean;
  readonly testID?: string;
}

/** En az 44×44 pt dokunma alanına sahip ikon butonu. */
export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  tone = 'default',
  size = 24,
  selected,
  testID,
}: IconButtonProps) {
  const { colors } = useTheme();
  const color = { default: colors.text, accent: colors.accentText, muted: colors.textMuted }[tone];
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={selected === undefined ? undefined : { selected }}
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [styles.base, { opacity: pressed ? 0.6 : 1 }]}
    >
      <Ionicons name={icon} size={size} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
