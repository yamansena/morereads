/**
 * Temizleme butonlu arama kutusu.
 */
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { MIN_TOUCH_TARGET } from '@/theme/tokens';
import { IconButton } from './IconButton';

/** `SearchInput` özellikleri. */
export interface SearchInputProps {
  readonly value: string;
  readonly onChangeText: (text: string) => void;
  readonly placeholder: string;
  readonly accessibilityLabel: string;
  readonly clearLabel: string;
}

/** Tema renklerini kullanan arama alanı. */
export function SearchInput({ value, onChangeText, placeholder, accessibilityLabel, clearLabel }: SearchInputProps) {
  const { colors, radius, spacing, fontSize } = useTheme();
  return (
    <View
      style={[
        styles.root,
        { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md, paddingLeft: spacing.md },
      ]}
    >
      <Ionicons name="search" size={18} color={colors.textMuted} importantForAccessibility="no" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        accessibilityLabel={accessibilityLabel}
        returnKeyType="search"
        autoCorrect={false}
        clearButtonMode="never"
        style={[styles.input, { color: colors.text, fontSize: fontSize.body, paddingHorizontal: spacing.sm }]}
      />
      {value.length > 0 ? (
        <IconButton icon="close-circle" tone="muted" size={20} accessibilityLabel={clearLabel} onPress={() => onChangeText('')} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, minHeight: MIN_TOUCH_TARGET },
  input: { flex: 1, minHeight: MIN_TOUCH_TARGET },
});
