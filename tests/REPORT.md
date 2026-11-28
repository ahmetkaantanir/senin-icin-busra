# Doğrulama raporu

Tarih: 28 Kasım 2026. Ortam: Windows, entegre Chromium/Playwright, localhost statik HTTP sunucusu.

## Gerçekleştirilen kontroller

| Kontrol | Sonuç |
| --- | --- |
| Matematik/durum ve uçtan uca etkileşim iddiaları | 47/47 geçti; son kaynak değişikliklerinden sonra tekrarlandı |
| Kalp denklemi ve simetri | Geçti; iki boyutta 2000 hedef koordinatı sınır içinde |
| Dokuz lale ve sekiz yıldız | Mesajları ayrı ayrı doğrulandı; tekrar tıklama sayaçları artırmıyor |
| Mektup, akrostiş, final, sürpriz, sıfırlama | Geçti; Türkçe metinler merkezi içerikle karşılaştırıldı |
| İleri/geri ve hızlı tıklama | Geçti; bütün geri geçişler, geçiş kilidi ve callback temizliği doğrulandı |
| Yerleşim taraması | 9 viewport × 7 sahne = 63 kontrol; yatay taşma, ekran dışı düğme ve 44 px altı kontrol bulunmadı |
| Gerçek pointer tıklaması | 390 px ekranda 9 lalenin taç kısmı ve 8 yıldız Playwright pointer tıklamasıyla keşfedildi |
| Klavye | Dokuz lale ve canlı sitede yedi sahnenin bütün görünür/etkin düğmeleri gerçek Tab sırasıyla erişildi; sahne başına 3, 4, 13, 12, 4, 5, 5 düğmede eksik yok |
| Normal hareket | Bahçede 5 kelebek + ambient; iki callback. Kalp 3,2 saniye sonra oluştu; dağıtma sonrası yeniden birleşti. Sahne çıkışında tek ambient callback kaldı |
| Azaltılmış hareket | Sistem medya tercihiyle motor durdu, callback sayısı 0; sabit parçacık kalp oluştu |
| Ses | İlk açılışta AudioContext yok; düğme açınca running, kapatınca suspended |
| Canvas + Storage + AudioContext hataları | Üçü aynı anda devre dışıyken yakalanmamış hata yok; 6. sahne SVG kalp alternatifiyle açıldı, ses kapalı kaldı |
| Modül yükleme hatası | Mektup isteği kesildiğinde başlangıç sahnesi korundu, kilit kalktı; ağ engeli kaldırılınca yeniden deneme çalıştı |
| GitHub Pages proje alt yolu | `/senin-icin-busra/` üzerinden modüller, CSS ve SVG kaynakları çalıştı |
| Harici ağ istekleri | İlk yüklemede 0; font, müzik, CDN ve takip isteği yok |
| Kaynak boyutu | İlk yükleme Resource Timing örneği yaklaşık 50 KB; JS/CSS/assets kaynak toplamı 65.281 bayt (son küçük metin değişiklikleri hariç) |
| Metin kontrast tokenları | muted/mor 7,77:1; ana metin/mor 13,07:1; düğme 12,43:1; mektup 10,00:1 |
| Editör tanılamaları | Hata yok |
| Canlı GitHub Pages | `built`, HTTPS zorlaması açık; gerçek HTTPS adresinde 47/47 otomatik iddia geçti; JS/Console hatası ve 400+ kaynak yanıtı yok |

Viewportlar: 320×568, 360×800, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1920×1080 ve 844×390.

## Bulunup düzeltilen sorunlar

Canvas desteği yokken ambient sahne değişiminin null bağlama erişmesi düzeltildi. Tarayıcının başarısız dinamik modül yüklemesini önbelleklemesi nedeniyle yeniden denemede benzersiz sorgu eki kullanıldı. Ses/hareket kontrolleri uzun sahnelerde erişilebilir kalması için sabit konumlandırıldı.

## Henüz doğrulanmayanlar

Gerçek iPhone/Safari, Android/Samsung Internet, Firefox, Edge, VoiceOver/NVDA ve fiziksel ekran döndürme testleri yapılmadı. Lighthouse, LCP, CLS, pil tüketimi ve sürekli 60 FPS sonucu ölçülmedi; bu puanlar sağlanmış gibi raporlanmaz. Görsel ekran görüntüsü incelemesi masaüstü ve mobil karşılama ile sınırlıdır; diğer sahneler otomatik davranış/yerleşim kontrolleriyle sınandı.

## Canlı yayın notu

`https://ahmetkaantanir.github.io/senin-icin-busra/` mevcut hesap alan adı nedeniyle `https://ahmetkaan.me/senin-icin-busra/` adresine HTTP 301 ile yönlenir. Son adres HTTP 200, güvenli bağlam `true`; 33 kaynakta harici köken isteği yok. Projeye alan adı eklenmedi. Diğer kullanıcı sitesi ayarına dokunulmadı.

## Tekrar çalıştırma

Yerel sunucuyu başlatın. Sayfayı yeni sekmede açıp tarayıcı konsolunda:

```js
await (await import('./tests/acceptance.js')).runAcceptance()
await (await import('./tests/layout.js')).inspectLayouts()
```

`runAcceptance` mevcut hikâye ilerlemesini test için değiştirir. Düzen testini istenen viewportta çalıştırın. Test dosyaları üretim başlangıcında yüklenmez.
