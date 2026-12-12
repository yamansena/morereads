/**
 * Seçeneklerden birini seçtiren yatay segment kontrolü (sekme görünümü).
 */
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { MIN_TOUCH_TARGET } from '@/theme/tokens';
import { AppText } from './AppText';

/** Tek bir segment seçeneği. */
export interface SegmentOption<T extends string> {
  readonly value: T;
  readonly label: string;
}

/** `SegmentedControl` özellikleri. */
export interface SegmentedControlProps<T extends string> {
  readonly options: readonly SegmentOption<T>[];
  readonly value: T;
  readonly onChange: (value: T) => void;
  /** Grubun ekran okuyucu etiketi. */
  readonly accessibilityLabel: string;
  /** `tab`: içerik filtreleyen sekmeler; `radio`: ayar seçimi. */
  readonly role?: 'tab' | 'radio';
}

/** Seçili segment vurgu rengiyle doldurulur. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
  role = 'tab',
}: SegmentedControlProps<T>) {
  const { colors, radius, spacing } = useTheme();
  return (
    <View
      accessibilityRole={role === 'tab' ? 'tablist' : 'radiogroup'}
      accessibilityLabel={accessibilityLabel}
      style={[styles.root, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md, padding: spacing.xs }]}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole={role}
            accessibilityLabel={option.label}
            // Sekmede "selected", radyo grubunda "checked" durumu ekran okuyucuların beklediği semantiktir.
            accessibilityState={role === 'tab' ? { selected } : { checked: selected }}
            onPress={() => onChange(option.value)}
            style={[
              styles.segment,
              { borderRadius: radius.sm, backgroundColor: selected ? colors.accent : 'transparent', paddingHorizontal: spacing.sm },
            ]}
          >
            <AppText weight="semibold" tone={selected ? 'onAccent' : 'muted'} numberOfLines={1} adjustsFontSizeToFit>
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: 'row', borderWidth: 1 },
  segment: { flex: 1, minHeight: MIN_TOUCH_TARGET, alignItems: 'center', justifyContent: 'center' },
});
