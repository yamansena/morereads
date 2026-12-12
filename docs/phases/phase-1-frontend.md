# Faz 1 — Frontend İskeleti (+ Faz 2 arayüzü)

Tasarım: `docs/superpowers/specs/2026-12-12-morereads-phase-1-design.md`
Plan: `docs/superpowers/plans/2026-12-12-morereads-phase-1.md`

## Kapsam
- Expo + TypeScript (strict) proje kurulumu, Expo Router, sekmeli yapı.
- Servis arayüzleri + mock implementasyon, ≥ 20 kitaplık sahte veri.
- Tema (Açık/Koyu/Sistem), 8 vurgu rengi, AsyncStorage kalıcılığı.
- i18n (TR/EN), cihaz dili algılama, yerel tarih/sayı biçimleri.
- Ekranlar: Kütüphane, Kitap detayı, Kulüpler (iskelet), Profil, Fotoğraf düzenleme, Ayarlar.
- Testler ve erişilebilirlik.

## Kapsam dışı
Backend, veritabanı, kimlik doğrulama, barkod, OCR, fotoğraf yükleme, kulüp işlevleri.

## Kabul kriterleri
- [ ] `npx expo start` ile iOS ve Android simülatöründe açılıyor. — *Bulut ortamında simülatör yok. iOS ve Android paketleri `npx expo export --platform ios --platform android` ile hatasız derlendi; simülatörde açma, geliştirici makinesinde doğrulanmalı.*
- [x] `npm test` tüm testleri geçiyor (16 dosya, 98 test).
- [x] `npx tsc --noEmit` hatasız; kodda `any` yok (`src/test/codeStandards.test.ts`).
- [x] Kütüphane: 3 durum sekmesi, arama, kitap kartları, boş durum, yükleme/hata durumu.
- [x] Kitap detayı: kapak, başlık, yazar, sayfa sayısı, durum değiştirme, puan, not; mock'a kaydediliyor.
- [x] Kulüpler: iskelet ve boş durum metni.
- [x] Profil: fotoğraf, ad, biyografi; fotoğrafa dokununca düzenleme ekranı açılıyor.
- [x] Fotoğraf düzenleme: 1:1 ve 4:5 kırpma, döndürme, parlaklık kaydırıcısı; kaydedince yerel önizleme güncelleniyor.
- [x] Ayarlar: dil, tema ve vurgu rengi yeniden başlatmadan anında uygulanıyor.
- [x] Tercihler AsyncStorage'da saklanıyor ve açılışta okunuyor.
- [x] İlk açılışta cihaz dili kullanılıyor; TR/EN değilse İngilizce.
- [x] Tarih ve sayılar seçili dile göre biçimleniyor.
- [x] 8 vurgu rengi × 2 tema için tüm metin/arka plan çiftleri ≥ 4.5 (testli).
- [x] Bileşenlerde sabit renk kodu yok (testli).
- [x] Kullanıcıya görünen metinler yalnızca `tr.json`/`en.json`'da; iki dosyanın anahtarları aynı (testli).
- [x] Tüm dokunulabilir öğeler ≥ 44×44 pt ve `accessibilityLabel` içeriyor.
- [x] Açık ve koyu temada her ekran okunabilir. — *Web derlemesi üzerinden 6 ekranın açık (TR, Okyanus) ve koyu (EN, Kehribar) temada ekran görüntüleri incelendi; native cihazda da bakılmalı.*

## Test notları
- **Birim:** `buildTheme`/kontrast (`src/theme`), `detectLanguage` ve çeviri anahtar eşitliği (`src/i18n`), `format` ve `normalizeSearch` (`src/utils`), `MockBookRepository` (`src/services`), tercih ayrıştırma (bozuk JSON, bilinmeyen değerler dahil), kırpma/döndürme hesapları (`src/features/profile`).
- **Bileşen:** Button, IconButton, SegmentedControl, RatingInput, BookCover (`src/components`).
- **Ekran (gerçek rota ağacıyla, `renderRouter`):** `src/test/screens/*` — her rota için render; kütüphane sekme/arama/boş/hata/navigasyon; detayda durum değiştirme, puan+not kaydı, bulunamadı; profil → düzenleme ve ayarlar navigasyonu; fotoğraf düzenleme akışı (izin reddi, iptal, kırp+döndür+parlaklık+kaydet); ayarlarda dil/tema/vurgu anlık değişimi ve kalıcılığı.
- **Bilinen davranış:** Testler fake timer kullanır (`renderRouter` açar); `findBy*` zaman aşımı `jest.setup.ts` içinde 5 sn'ye çıkarıldı.
- **Bilinen kısıtlar:** Parlaklık piksellere işlenmez, önizleme katmanıyla gösterilir. Mock değişiklikleri yeniden başlatınca sıfırlanır. Web'de `adjustsFontSizeToFit` olmadığından dar segment etiketleri kısalabilir (iOS/Android'de küçülerek sığar).
- **Manuel (geliştirici makinesinde):** simülatörde her ekranı iki tema ve iki dilde gezme; VoiceOver/TalkBack ile etiket kontrolü; galeriden gerçek fotoğrafla düzenleme.
