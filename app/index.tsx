/**
 * Kök yol: uygulama Kütüphane sekmesiyle açılır.
 */
import { Redirect } from 'expo-router';

/** `/` adresini kütüphaneye yönlendirir. */
export default function Index() {
  return <Redirect href="/library" />;
}
