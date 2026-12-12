# ADR 0001: React Native + Expo + TypeScript

- **Durum:** Kabul edildi
- **Tarih:** 2026-12-12

## Bağlam
MoreReads, iOS ve Android'de çalışacak bir mobil uygulama. Ekip küçük; tek kod tabanı, hızlı geri bildirim döngüsü ve güçlü tip güvenliği isteniyor. Fotoğraf seçme/düzenleme, yerelleştirme ve yerel depolama gibi native yeteneklere ihtiyaç var.

## Seçenekler
1. **React Native + Expo + TypeScript** — Tek kod tabanı; Expo SDK native modülleri (image-picker, image-manipulator, localization) hazır sunar; Expo Router ile dosya tabanlı yönlendirme; EAS ile derleme.
2. **React Native CLI (bare)** — Native katmanda tam kontrol, ancak kurulum ve bakım maliyeti yüksek.
3. **Flutter** — Olgun ve hızlı, ancak Dart ekosistemi; web/JS bilgisini yeniden kullanamayız.
4. **Ayrı native uygulamalar (Swift/Kotlin)** — En iyi platform deneyimi, iki kat maliyet.

## Karar
React Native + Expo (managed workflow) + TypeScript `strict` modu. Yönlendirme için Expo Router. `any` yasak; `src/test/codeStandards.test.ts` kaynak kodu tarayarak bunu her test çalıştırmasında doğrular.

## Sonuçlar
- Uygulama Expo SDK 58 (React Native 0.88, React 19.3) ile kuruldu.
- ➕ Tek kod tabanı, hızlı yenileme, Expo modülleriyle native yeteneklere kolay erişim.
- ➕ Strict TS, servis arayüzlerinin (ADR 0002) sözleşme olarak kullanılmasını sağlar.
- ➖ Expo SDK'nın desteklemediği bir native ihtiyaç doğarsa development build / config plugin gerekir.
- ➖ SDK yükseltmeleri yılda birkaç kez planlanmalı.
