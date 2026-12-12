/**
 * i18next tip genişletmesi: `t('...')` çağrılarındaki anahtarlar derleme zamanında doğrulanır.
 */
import 'i18next';
import type en from './en.json';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: typeof en };
  }
}
