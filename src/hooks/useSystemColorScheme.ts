/**
 * Cihazın açık/koyu ayarını okuyan ince sarmalayıcı.
 *
 * Doğrudan `useColorScheme` yerine bu modül kullanılır; testlerde sistem temasını
 * değiştirmek için tek bir noktayı mock'lamak yeterli olur.
 */
import { useColorScheme } from 'react-native';
import type { ColorScheme } from '@/theme/tokens';

/** Cihaz şemasını döndürür; bilinmiyorsa açık tema kabul edilir. */
export function useSystemColorScheme(): ColorScheme {
  return useColorScheme() === 'dark' ? 'dark' : 'light';
}
