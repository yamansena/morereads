# ADR 0002: Sahte servis katmanı (repository pattern)

- **Durum:** Kabul edildi
- **Tarih:** 2026-12-12

## Bağlam
Faz 1–2'de backend yok; faz 3'te gelecek. Arayüzün şimdiden gerçekçi veriyle geliştirilmesi ve test edilmesi, backend geldiğinde de ekranların değişmemesi gerekiyor. Kimlik doğrulama, barkod ve OCR da ileride gelecek.

## Seçenekler
1. **Ekranlarda doğrudan JSON import** — En basit; ancak async davranış, hata ve yükleme durumları test edilemez, faz 3'te her ekran değişir.
2. **HTTP seviyesinde mock (MSW vb.)** — Gerçek istemci kodu çalışır; ancak API sözleşmesi henüz yok, React Native'de kurulumu ağır.
3. **Repository arayüzleri + bellek içi mock implementasyon** — Ekranlar yalnızca TypeScript arayüzünü bilir; implementasyon bir context sağlayıcısıyla enjekte edilir.

## Karar
Seçenek 3. `src/services/api/` altında `BookRepository`, `UserRepository`, `AuthService`, `BarcodeScanner`, `OcrService` arayüzleri; `mock/` altında implementasyonları. `ServicesProvider` bunları React context ile sağlar. Sunucu verisi TanStack Query hook'ları üzerinden okunur ve repository'yi çağırır. Mock, yapılandırılabilir yapay gecikme ve deterministik veri kullanır.

## Sonuçlar
- ➕ Faz 3'te yalnızca yeni bir `HttpBookRepository` yazılıp sağlayıcıda değiştirilir.
- ➕ Testlerde gecikme 0, veri deterministik; hata senaryoları kolayca simüle edilir.
- ➕ Yükleme/hata/boş durumları şimdiden gerçekçi.
- ➖ Mock'taki değişiklikler bellekte kalır, yeniden başlatınca sıfırlanır (bilinçli).
- ➖ Arayüz, gerçek API sözleşmesi belirlenince revize edilebilir.
