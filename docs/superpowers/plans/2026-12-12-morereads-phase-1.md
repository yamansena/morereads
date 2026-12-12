# MoreReads Faz 1 Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Onaylı tasarıma göre Expo + TS frontend iskeletini, tema/dil/mock servis katmanıyla birlikte testli şekilde kurmak.
**Architecture:** Expo Router ekranları yalnızca `src/` altındaki hook ve bileşenleri kullanır. Sunucu verisi `ServicesProvider` ile enjekte edilen repository arayüzlerinden TanStack Query ile okunur. Tercihler (tema modu, vurgu, dil) `PreferencesProvider` + AsyncStorage'da; tema `buildTheme(scheme, accentId)` saf fonksiyonu ile üretilir.
**Tech Stack:** Expo SDK 58, Expo Router, TypeScript strict, TanStack Query v5, AsyncStorage, i18next/react-i18next, expo-localization, expo-image-picker, expo-image-manipulator, @react-native-community/slider, Jest + jest-expo + RNTL.
**Spec:** `docs/superpowers/specs/2026-12-12-morereads-phase-1-design.md`

## Global Constraints
- `any` yok; `strict: true`.
- Kullanıcıya görünen her metin `src/i18n/{tr,en}.json` içinde; anahtar kümeleri aynı.
- `src/components`, `src/features`, `app/` altında hex renk kodu yok.
- Dokunulabilir öğeler ≥ 44×44 pt, `accessibilityLabel` + `accessibilityRole`.
- Her modül ve export için Türkçe JSDoc; satır içi yorumlar "neden" anlatır.
- Tercih anahtarı: `morereads.preferences.v1`. Varsayılan: `{ themeMode: 'system', accentId: 'ocean', language: <cihaz> }`.

## Review Focus
1. AsyncStorage'da bozuk JSON / bilinmeyen `accentId` → varsayılanlara düşmeli, çökmemeli (Task 2 testi).
2. Türkçe büyük/küçük harf araması ("İSTANBUL" ↔ "istanbul", "ı") → eşleşmeli (Task 3 testi).
3. Var olmayan kitap id'si ile detay rotası → "bulunamadı" boş durumu (Task 6 testi).
4. `system` modunda cihaz şeması değişince tema canlı güncellenmeli (Task 2 testi).
5. Desteklenmeyen cihaz dili (ör. `de-DE`) → İngilizce (Task 2 testi).

---

### Task 1: Proje iskeleti ve test altyapısı
Files: `package.json`, `tsconfig.json`, `app.json`, `jest.config.js`, `jest.setup.ts`, `babel.config.js`
- [ ] create-expo-app ile TS şablonu; bağımlılıkları `npx expo install` ile ekle.
- [ ] `npm test` ve `npx tsc --noEmit` boş projede geçer. Commit.

### Task 2: Tema, i18n ve tercihler
Files: `src/theme/{palette,tokens,contrast,buildTheme,ThemeProvider}.ts(x)`, `src/i18n/{index,detectLanguage}.ts`, `src/i18n/{tr,en}.json`, `src/features/settings/preferences.ts`, `src/hooks/usePreferences.tsx`, `src/utils/format.ts`
Interfaces (Produces):
- `type AccentId = 'ocean'|'forest'|'coral'|'rose'|'purple'|'amber'|'teal'|'indigo'`; `ACCENTS: readonly { id: AccentId; hex: string }[]`
- `contrastRatio(a: string, b: string): number`
- `buildTheme(scheme: 'light'|'dark', accentId: AccentId): Theme` — `Theme.colors` = background, surface, text, textMuted, border, danger, accent, onAccent, accentText
- `useTheme(): Theme`; `usePreferences(): { preferences, setThemeMode, setAccent, setLanguage, ready }`
- `detectLanguage(locales: readonly { languageCode: string | null }[]): 'tr'|'en'`
- `formatNumber(n, lang)`, `formatDate(d, lang)`
Tests: 8×2 kontrast çiftleri ≥ 4.5; tr/en anahtar eşitliği; detectLanguage (`de` → `en`); bozuk depolama → varsayılan; tercih değişimi kaydedilir; format TR/EN. Commit.

### Task 3: Servis katmanı ve mock veri
Files: `src/services/api/{types,BookRepository,UserRepository,AuthService,BarcodeScanner,OcrService,ServicesProvider}.ts(x)`, `src/services/api/mock/*`, `src/data/mocks/{books,user}.ts`, `src/utils/normalizeSearch.ts`, `src/hooks/{useBooks,useUser}.ts`
Interfaces: tasarım §7'deki imzalar; `BookStatus = 'toRead'|'reading'|'read'`; `createMockServices(options?: { delayMs?: number }): Services`.
Tests: ≥ 20 kitap; durum filtresi; Türkçe arama; updateStatus/saveReview; puan 1–5 dışını reddeder. Commit.

### Task 4: Ortak bileşenler
Files: `src/components/{Screen,Button,Card,BookCover,BookCard,EmptyState,SearchInput,SegmentedControl,RatingInput,IconButton}.tsx`
Tests: Button accent/onAccent stilini kullanır; minimum boyut 44; hex yok testi (`src/**`, `app/**` taranır, `theme/` ve `data/` hariç). Commit.

### Task 5: Yönlendirme, sağlayıcılar ve ekranlar
Files: `app/_layout.tsx`, `app/(tabs)/_layout.tsx`, `app/(tabs)/{library,clubs,profile}.tsx`, `app/settings.tsx`, `app/book/[id].tsx`, `src/features/{library,profile,settings}/*`, `src/test/renderWithProviders.tsx`
Tests: her ekran için render; kütüphane arama/sekme/boş durum; detay kaydetme + bulunamadı; ayarlarda dil → metin anında değişir; tema → arka plan token değişir; vurgu → buton rengi değişir. Commit.

### Task 6: Profil fotoğrafı düzenleme
Files: `app/profile/edit-photo.tsx`, `src/features/profile/{PhotoEditor,profilePhotoStore,photoOps}.ts(x)`
Interfaces: `computeCenteredCrop(w, h, aspect: '1:1'|'4:5'): { originX, originY, width, height }`; `brightnessOverlay(value: number): { color: 'black'|'white'; opacity: number }`.
Tests: kırpma hesapları; overlay; kaydet → profil önizlemesi güncellenir. Commit.

### Task 7: Doğrulama ve dokümantasyon
- [ ] `npm test`, `npx tsc --noEmit`, `npx expo export --platform ios --platform android` geçer.
- [ ] `docs/phases/phase-1-frontend.md` kriterlerini işaretle, README yaz. Commit.
