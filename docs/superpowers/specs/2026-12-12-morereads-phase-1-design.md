# MoreReads — Faz 1 ve Faz 2 (arayüz) Tasarım Dokümanı

- **Tarih:** 2026-12-12
- **Durum:** Onaylandı (2026-12-12)
- **İlgili:** ADR 0001–0004, `docs/phases/phase-1-frontend.md`

## 1. Amaç

MoreReads, kullanıcının kişisel kitap kütüphanesini yönettiği ve ileride kitap kulüplerine katılacağı bir mobil uygulamadır. Bu fazın amacı, backend'den bağımsız çalışan, test edilmiş ve tema/dil açısından eksiksiz bir **frontend iskeleti** kurmaktır. Faz 3'te gerçek backend geldiğinde yalnızca servis implementasyonu değişmeli, ekranlar değişmemelidir.

**Başarı:** Uygulama iOS ve Android simülatöründe açılır; kütüphane, kitap detayı, profil (fotoğraf düzenleme dahil) ve ayarlar sahte veriyle uçtan uca kullanılabilir; tema, vurgu rengi ve dil yeniden başlatmadan değişir; tüm testler ve `tsc` temizdir.

## 2. Kapsam

- Expo Router ile dosya tabanlı yönlendirme, 3 sekme (Kütüphane, Kulüpler, Profil) + Ayarlar + Kitap detayı + Fotoğraf düzenleme.
- Servis arayüzleri ve bellek içi (in-memory) mock implementasyonları; en az 20 kitaplık sahte veri.
- Açık/Koyu/Sistem tema, 8 renklik vurgu paleti, AsyncStorage ile kalıcılık.
- Türkçe/İngilizce i18n, cihaz dili algılama, dile göre tarih ve sayı biçimleri.
- Profil fotoğrafı düzenleme: kırpma (1:1, 4:5), döndürme, parlaklık; sonuç yalnızca yerel önizleme.
- Jest + jest-expo + React Native Testing Library testleri.
- Erişilebilirlik: ≥ 44×44 pt dokunma alanı, `accessibilityLabel` / `accessibilityRole`.

## 3. Kapsam dışı (bu fazda yok)

Backend, veritabanı, kimlik doğrulama, barkod okuma, OCR, fotoğraf yükleme, kulüp işlevleri, push bildirimleri, çevrimdışı senkronizasyon. Kimlik doğrulama, barkod ve OCR için yalnızca **arayüz (interface) + mock** tanımlanır; arayüzde kullanılmaz.

**Bilinçli kısıt:** Kitap durumu, puan ve not değişiklikleri mock servisin belleğinde tutulur; uygulama kapanınca sıfırlanır ("sahte kayıt"). Profil fotoğrafı düzenlemesi de yalnızca oturum içi önizlemedir.

## 4. Ekranlar

| Rota | Dosya | İçerik |
|---|---|---|
| Kütüphane (sekme) | `app/(tabs)/library.tsx` | Üstte arama kutusu; altında durum sekmeleri: Okunacaklar / Okunuyor / Okundu (sekmeler durum filtresinin kendisidir). Kitap kartı listesi. Sonuç yoksa boş durum (sekmeye ve aramaya göre farklı mesaj). Yükleniyor ve hata durumları. |
| Kitap detayı | `app/book/[id].tsx` | Kapak, başlık, yazar, sayfa sayısı (yerel sayı biçimiyle), eklenme tarihi (yerel tarih biçimiyle), durum seçici, 1–5 yıldız puan, not alanı, Kaydet butonu → mock servise yazılır, başarı mesajı. |
| Kulüpler (sekme) | `app/(tabs)/clubs.tsx` | Başlık + boş durum metni ("Yakında"). |
| Profil (sekme) | `app/(tabs)/profile.tsx` | Fotoğraf, ad, biyografi, okuma istatistikleri (sayılar yerel biçimde). Fotoğrafa dokununca düzenleme ekranı; başlıkta Ayarlar ikonu. |
| Fotoğraf düzenleme (modal) | `app/profile/edit-photo.tsx` | Galeriden seç (veya mevcut fotoğraf), oran seçimi 1:1 / 4:5, 90° döndürme, parlaklık kaydırıcısı, İptal / Kaydet. |
| Ayarlar | `app/settings.tsx` | Dil (Türkçe / English), Tema (Açık / Koyu / Sistem), vurgu rengi seçici (8 renk örneği, seçili olan işaretli). Değişiklik anında uygulanır. |

Metin taslağı — Kütüphane:
```
┌─────────────────────────────┐
│ Kütüphanem                  │
│ [🔍 Kitap veya yazar ara   ]│
│ [Okunacaklar][Okunuyor][Okundu]
│ ┌──┐ Simyacı                │
│ │▓▓│ Paulo Coelho · 184 sf  │
│ └──┘                        │
│ ...                         │
├─────────────────────────────┤
│ Kütüphane  Kulüpler  Profil │
└─────────────────────────────┘
```

## 5. Renk sistemi

### 5.1 Nötr tokenlar
| Token | Açık | Koyu |
|---|---|---|
| `background` | `#F8FAFC` | `#0F172A` |
| `surface` | `#FFFFFF` | `#1E293B` |
| `text` | `#0F172A` | `#F1F5F9` |
| `textMuted` | `#475569` | `#94A3B8` |
| `border` | `#CBD5E1` | `#334155` |
| `danger` | `#B91C1C` | `#F87171` |

Bileşenler yalnızca `useTheme()` ile tokenları okur; bileşen dosyalarında hex kodu bulunmaz (bunu bir test/lint kontrolü doğrular). Tek istisna: mock verideki kitap kapağı renkleri (bunlar tema değil, veridir).

### 5.2 Vurgu rengi
Palet: Okyanus Mavisi `#2563EB` (varsayılan), Orman Yeşili `#16A34A`, Mercan `#F97316`, Gül `#EC4899`, Mor `#7C3AED`, Kehribar `#F59E0B`, Turkuaz `#14B8A6`, İndigo `#4338CA`.

**Önemli bulgu:** Ölçümlere göre bu renklerin çoğu ham haliyle 4.5:1'i her yerde sağlamıyor:

| Renk | Beyaz metin üstünde | Koyu arka plan (`#0F172A`) üstünde |
|---|---|---|
| Okyanus | 5.17 ✅ | 3.45 ❌ |
| Orman | 3.30 ❌ | 5.42 ✅ |
| Mercan | 2.80 ❌ | 6.37 ✅ |
| Gül | 3.53 ❌ | 5.06 ✅ |
| Mor | 5.70 ✅ | 3.13 ❌ |
| Kehribar | 2.15 ❌ | 8.31 ✅ |
| Turkuaz | 2.49 ❌ | 7.17 ✅ |
| İndigo | 7.90 ✅ | 2.26 ❌ |

Bu yüzden kullanıcı **tek bir vurgu rengi** seçer (tek kaynak token: `accent`), ve tema bu tokendan iki türetilmiş token hesaplar:

- `onAccent`: vurgu dolgusunun üzerindeki metin rengi. Beyaz veya koyu (`#0F172A`) arasından kontrastı yüksek olan seçilir. (Örn. Kehribar butonda koyu yazı, İndigo butonda beyaz yazı.) 8 rengin hepsinde biri ≥ 4.5:1 sağlıyor.
- `accentText`: vurgu renginin metin/ikon olarak kullanıldığı yerler (bağlantı, seçili sekme etiketi). Açık temada koyulaştırılır, koyu temada açılaştırılır; `background` ve `surface` üzerinde ≥ 4.5:1 olana kadar adım adım ayarlanır. Ton korunur, yalnızca açıklık değişir.

Testler: 8 renk × 2 tema için `onAccent/accent`, `accentText/background`, `accentText/surface` ve nötr `text/background`, `text/surface`, `textMuted/background`, `textMuted/surface` çiftlerinin hepsi ≥ 4.5:1.

### 5.3 Tema modu ve kalıcılık
Mod: `light | dark | system`. `system`, `useColorScheme()` ile cihazı canlı takip eder. Tercihler (`themeMode`, `accentId`, `language`) AsyncStorage'da tek bir JSON anahtarında (`morereads.preferences.v1`) tutulur. Açılışta okunana kadar splash ekranı gösterilir; böylece yanlış tema/dil ile kısa bir yanıp sönme olmaz. Bozuk veya eski veri varsayılanlara düşer.

## 6. Dil

- i18next + react-i18next; `src/i18n/tr.json`, `en.json`. Kullanıcıya görünen her metin bu dosyalarda.
- İlk açılış: kayıtlı tercih yoksa `expo-localization` ile cihaz dili; `tr` veya `en` değilse `en`.
- Dil değişimi `i18n.changeLanguage` ile anında; sekme başlıkları dahil her şey yeniden çizilir.
- Tarih/sayı: `Intl.DateTimeFormat` / `Intl.NumberFormat` seçili dille (`tr-TR` / `en-US`); `src/utils/format.ts` içinde sarmalanır.
- Bir test, `tr.json` ve `en.json` anahtar kümelerinin birebir aynı olduğunu doğrular.

## 7. Veri ve servis katmanı

```ts
interface BookRepository {
  list(query: { status?: BookStatus; search?: string }): Promise<Book[]>;
  getById(id: string): Promise<Book | null>;
  updateStatus(id: string, status: BookStatus): Promise<Book>;
  saveReview(id: string, review: { rating: number | null; note: string }): Promise<Book>;
}
interface UserRepository { getCurrentUser(): Promise<User>; }
interface AuthService, BarcodeScanner, OcrService  // yalnızca arayüz + mock, UI'da kullanılmaz
```

- `MockBookRepository`: mock veriyi kopyalayıp bellekte tutar, yapay gecikme ekler (testlerde 0), arama başlık ve yazarda büyük/küçük harf ve Türkçe karakter duyarsız (`İ/ı` sorunları için `toLocaleLowerCase('tr')` + aksan normalizasyonu).
- Repository'ler bir `ServicesProvider` (React context) ile verilir; testlerde ve faz 3'te değiştirilebilir.
- TanStack Query hook'ları: `useBooks`, `useBook`, `useUpdateBookStatus`, `useSaveReview`, `useCurrentUser`. Mutasyonlar ilgili sorguları geçersiz kılar.
- Kapaklar: ağ bağımlılığı olmasın diye görsel yerine mock verideki renk + başlık baş harfleriyle çizilen `BookCover` bileşeni. `coverUrl` alanı modelde opsiyonel tutulur (faz 3 için).

## 8. Profil fotoğrafı düzenleme

- Kaynak: `expo-image-picker` ile galeriden seçim; seçilmezse mevcut (mock) fotoğraf.
- Kırpma ve döndürme: `expo-image-manipulator` (merkezden, seçilen orana göre kırpma; 90° adımlarla döndürme).
- Parlaklık: `@react-native-community/slider` (−50…+50). `expo-image-manipulator` parlaklığı desteklemediği için parlaklık piksellere işlenmez; değer fotoğrafla birlikte saklanır ve önizlemede yarı saydam siyah/beyaz katmanla uygulanır. Faz 3'te yükleme sırasında sunucu veya native bir filtre ile kalıcı hale getirilebilir.
- Kaydet: sonuç (`uri`, `aspect`, `brightness`) yerel profil durumuna yazılır, profil ekranı önizlemesi güncellenir. Yükleme yok.

## 9. Klasör yapısı

```
app/
  _layout.tsx            Sağlayıcılar (Query, Services, Preferences, Theme, i18n), Stack
  (tabs)/_layout.tsx     Sekme çubuğu
  (tabs)/library.tsx
  (tabs)/clubs.tsx
  (tabs)/profile.tsx
  settings.tsx
  book/[id].tsx
  profile/edit-photo.tsx (modal)
src/
  components/            Button, Card, BookCard, BookCover, EmptyState, SearchInput,
                         SegmentedControl, RatingInput, Screen, IconButton
  features/
    library/             LibraryList, filtreleme mantığı, hook'lar
    profile/             ProfileHeader, PhotoEditor, profil fotoğrafı durumu
    settings/            LanguagePicker, ThemeModePicker, AccentPicker
  services/api/          types.ts, BookRepository.ts, UserRepository.ts, AuthService.ts,
                         BarcodeScanner.ts, OcrService.ts, mock/*, ServicesProvider.tsx
  theme/                 tokens.ts, palette.ts, contrast.ts, buildTheme.ts, ThemeProvider.tsx
  i18n/                  index.ts, tr.json, en.json, detectLanguage.ts
  data/mocks/            books.ts (≥ 20 kitap), user.ts
  hooks/                 usePreferences, useBooks, ...
  utils/                 format.ts, normalizeSearch.ts
__tests__/ veya dosya yanında *.test.tsx
```

## 10. Yaklaşımlar

| Konu | Seçenekler | Seçim ve gerekçe |
|---|---|---|
| Platform | Expo/RN, Flutter, saf RN CLI | Senin kararın: Expo + TS (ADR 0001) |
| Backend bağımsızlığı | Doğrudan JSON import, MSW benzeri HTTP mock, repository arayüzü | Repository arayüzü + bellek içi mock (ADR 0002): ekranlar HTTP ayrıntısından habersiz, faz 3'te tek noktadan değişim |
| Tema | Bileşen içi koşullu renkler, styled-components, token + context | Token + context (ADR 0003): bağımlılık yok, test edilebilir, kontrast hesaplanabilir |
| Vurgu kontrastı | Ham renk her yerde, paleti değiştirmek, türetilmiş tokenlar | Türetilmiş `onAccent`/`accentText`: seçtiğin renkler değişmez, AA yine sağlanır |
| i18n | i18next, expo-localization + kendi sözlüğü, lingui | Senin kararın: i18next (ADR 0004) |
| Tercih durumu | Zustand, Redux, Context + AsyncStorage | Context + AsyncStorage: üç alan için ek kütüphane gereksiz |

## 11. Benim kararlarım (düzeltebilirsin)

1. Kütüphanedeki üç sekme, durum filtresinin kendisi; arama aktif sekme içinde çalışır. Ayrı bir "Tümü" sekmesi yok.
2. Ayarlar'a Profil ekranının başlığındaki dişli ikonundan gidilir.
3. Kitap kapakları görsel değil, renk + baş harf ile çizilir (ağ yok, test kararlı).
4. Parlaklık piksellere işlenmez, önizleme katmanıyla gösterilir (bkz. §8).
5. Fotoğraf düzenleme için ayrı rota: `app/profile/edit-photo.tsx` (senin klasör listende yoktu).
6. Sahte kayıtlar oturum boyunca bellekte; yeniden başlatınca sıfırlanır.
7. Ekran testleri `expo-router/testing-library` (`renderRouter`) ile yazılır.
8. Simülatör doğrulaması: bu bulut ortamında iOS/Android simülatörü yok. Burada `tsc`, `jest` ve `expo export` (iOS + Android paket derlemesi) ile doğrularım; simülatörde açma adımını senin makinende yapman gerekecek (veya bir bilgisayar bağlarsan oradan denerim).

## 12. Builder'a bırakılanlar
Bileşen iç düzenleri, ikon seti (`@expo/vector-icons`), boşluk/tipografi ölçeği, mock kitapların seçimi, yapay gecikme süresi.
