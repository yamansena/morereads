# MoreReads

Kişisel kitap kütüphanesi ve kitap kulüpleri için React Native (Expo) uygulaması. Bu sürüm Faz 1'dir: frontend iskeleti, backend yok; tüm veriler sahte servis katmanından gelir.

## Gereksinimler
- Node.js 22+
- iOS için Xcode simülatörü, Android için Android Studio emülatörü (veya Expo Go)

## Komutlar

```bash
npm install
```

```bash
npx expo start
```

```bash
npm test
```

```bash
npx tsc --noEmit
```

## Yapı
- `app/` — Expo Router rotaları (ince; ekranlar `src/features/` altında)
- `src/components/` — tema token'larını kullanan ortak bileşenler
- `src/features/` — ekranlar ve ekrana özel mantık (library, book, clubs, profile, settings)
- `src/services/api/` — servis arayüzleri ve `mock/` implementasyonları
- `src/theme/` — palet, token'lar, kontrast hesapları, `ThemeProvider`
- `src/i18n/` — `tr.json`, `en.json`, i18next yapılandırması
- `src/data/mocks/` — 24 sahte kitap ve kullanıcı

## Dokümanlar
- Tasarım: `docs/superpowers/specs/2026-12-12-morereads-phase-1-design.md`
- Kararlar: `docs/adr/`
- Faz kapsamı ve kabul kriterleri: `docs/phases/phase-1-frontend.md`
