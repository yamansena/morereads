# Faz 1 — Frontend İskeleti (+ Faz 2 arayüzü)

Tasarım: `docs/superpowers/specs/2026-12-12-morereads-phase-1-design.md`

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
- [ ] `npx expo start` ile iOS ve Android simülatöründe açılıyor.
- [ ] `npm test` tüm testleri geçiyor.
- [ ] `npx tsc --noEmit` hatasız; kodda `any` yok.
- [ ] Kütüphane: 3 durum sekmesi, arama, kitap kartları, boş durum, yükleme/hata durumu.
- [ ] Kitap detayı: kapak, başlık, yazar, sayfa sayısı, durum değiştirme, puan, not; mock'a kaydediliyor.
- [ ] Kulüpler: iskelet ve boş durum metni.
- [ ] Profil: fotoğraf, ad, biyografi; fotoğrafa dokununca düzenleme ekranı açılıyor.
- [ ] Fotoğraf düzenleme: 1:1 ve 4:5 kırpma, döndürme, parlaklık kaydırıcısı; kaydedince yerel önizleme güncelleniyor.
- [ ] Ayarlar: dil, tema ve vurgu rengi yeniden başlatmadan anında uygulanıyor.
- [ ] Tercihler AsyncStorage'da saklanıyor ve açılışta okunuyor.
- [ ] İlk açılışta cihaz dili kullanılıyor; TR/EN değilse İngilizce.
- [ ] Tarih ve sayılar seçili dile göre biçimleniyor.
- [ ] 8 vurgu rengi × 2 tema için tüm metin/arka plan çiftleri ≥ 4.5:1 (testli).
- [ ] Bileşenlerde sabit renk kodu yok (testli).
- [ ] Kullanıcıya görünen metinler yalnızca `tr.json`/`en.json`'da; iki dosyanın anahtarları aynı (testli).
- [ ] Tüm dokunulabilir öğeler ≥ 44×44 pt ve `accessibilityLabel` içeriyor.
- [ ] Açık ve koyu temada her ekran okunabilir (manuel kontrol).

## Test notları
- **Birim:** `buildTheme`, kontrast hesapları, `detectLanguage`, `format`, arama normalizasyonu, `MockBookRepository`, tercih okuma/yazma (bozuk veri dahil).
- **Ekran render testleri:** her rota için `renderRouter` ile en az bir test.
- **Davranış testleri:** tema modu değişimi token'ları günceller; vurgu rengi değişimi butonları günceller; dil değişimi metinleri yeniden başlatmadan değiştirir; tercihler AsyncStorage'a yazılır ve yeniden yüklemede okunur.
- **Manuel:** simülatörde açık/koyu tema ve iki dilde her ekranı gezme; VoiceOver/TalkBack ile etiket kontrolü.
- **Ortam notu:** Bulut ortamında simülatör yok; burada `tsc`, `jest` ve `npx expo export` ile derleme doğrulanır, simülatör kontrolü geliştirici makinesinde yapılır.
