# ADR 0003: Tema ve renk sistemi için design token yaklaşımı

- **Durum:** Kabul edildi
- **Tarih:** 2026-12-12

## Bağlam
Uygulama açık, koyu ve sistem temasını; kullanıcının seçtiği 8 vurgu renginden birini desteklemeli. Tüm metin/arka plan çiftleri WCAG AA (≥ 4.5:1) olmalı. Ölçümler, paletteki renklerin çoğunun ham haliyle her temada bu oranı sağlamadığını gösterdi (ör. Kehribar beyaz üstünde 2.15:1, İndigo koyu arka planda 2.26:1).

## Seçenekler
1. **Bileşen içinde koşullu renkler** — Hızlı başlar; renkler dağılır, kontrast denetlenemez.
2. **Hazır stil kütüphanesi (styled-components, Tamagui, NativeWind)** — Güçlü; ek bağımlılık ve öğrenme maliyeti, ihtiyacımızdan büyük.
3. **Saf TS token nesneleri + `ThemeProvider` context + türetilmiş vurgu tokenları** — Bağımlılık yok; tema saf bir fonksiyonla (`buildTheme(mode, accent)`) üretilir ve birim testlenir.

## Karar
Seçenek 3. Nötr tokenlar (`background`, `surface`, `text`, `textMuted`, `border`, `danger`) açık/koyu için sabit tanımlanır. Vurgu tek bir kaynak tokendır (`accent`); ondan iki token türetilir:
- `onAccent`: vurgu dolgusu üzerindeki metin — beyaz/koyu arasından kontrastı yüksek olan.
- `accentText`: vurgunun metin olarak kullanıldığı yerler — `background` ve `surface` üzerinde ≥ 4.5:1 olana kadar açıklığı ayarlanmış vurgu.
Bileşenler yalnızca `useTheme()` ile token okur; bileşen kodunda hex kodu yasaktır. Tercihler AsyncStorage'da saklanır.

## Sonuçlar
- ➕ Kullanıcının seçtiği renkler değişmeden kalır, erişilebilirlik yine sağlanır.
- ➕ 8 renk × 2 tema için tüm kontrast çiftleri otomatik test edilir.
- ➕ Yeni renk eklemek tek satır; testler otomatik kapsar.
- ➖ `accentText`, bazı renklerde seçilen tondan belirgin şekilde koyu/açık görünebilir.
- ➖ Gelişmiş stil özellikleri (responsive varyantlar vb.) elle yazılır.
