/**
 * Tema token'larıyla renklendirilmiş metin bileşeni.
 *
 * Tüm metinler bu bileşenden geçer ki renk ve boyutlar tek yerden yönetilsin ve
 * koyu temada okunamayan sabit renkli metin kalmasın.
 */
import { Text, type TextProps } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';

/** Metin varyantları. */
export type TextVariant = 'display' | 'title' | 'subtitle' | 'body' | 'caption';
/** Metin tonları; her biri bir renk token'ına karşılık gelir. */
export type TextTone = 'default' | 'muted' | 'accent' | 'danger' | 'onAccent';

/** `AppText` özellikleri. */
export interface AppTextProps extends TextProps {
  readonly variant?: TextVariant;
  readonly tone?: TextTone;
  readonly weight?: 'regular' | 'semibold' | 'bold';
}

/** Temaya duyarlı metin. */
export function AppText({ variant = 'body', tone = 'default', weight, style, ...rest }: AppTextProps) {
  const { colors, fontSize } = useTheme();
  const color = {
    default: colors.text,
    muted: colors.textMuted,
    accent: colors.accentText,
    danger: colors.danger,
    onAccent: colors.onAccent,
  }[tone];
  const defaultWeight = variant === 'display' || variant === 'title' ? 'bold' : 'regular';
  const fontWeight = { regular: '400', semibold: '600', bold: '700' } as const;
  return (
    <Text
      style={[
        {
          color,
          fontSize: fontSize[variant],
          lineHeight: Math.round(fontSize[variant] * 1.35),
          fontWeight: fontWeight[weight ?? defaultWeight],
        },
        style,
      ]}
      {...rest}
    />
  );
}
