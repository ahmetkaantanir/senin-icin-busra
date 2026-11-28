# Senin İçin, Büşra ♡

Ahmet’ten Büşra’ya; yedi sahneden oluşan sinematik, Türkçe bir dijital hikâye. HTML, CSS, modüler Vanilla JavaScript, SVG ve Canvas 2D kullanır. Backend, veritabanı, framework, ücretli servis, paket kurulumu ve derleme gerektirmez.

**Canlı site:** https://ahmetkaan.me/senin-icin-busra/

**Kaynak kodu:** https://github.com/ahmetkaantanir/senin-icin-busra

## Yerel önizleme

Windows PowerShell:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ./tools/serve.ps1
```

Tarayıcıda `http://localhost:8000/` açın. VS Code içindeki **Preview romantic experience** görevi de aynı sunucuyu başlatır. Python kuruluysa `python -m http.server 8000` kullanılabilir. ES Modules nedeniyle dosyaya çift tıklayarak açmayın. Sunucuyu `Ctrl+C` ile durdurun.

## Deneyim

1. Yıldızlı karşılama ve hilal.
2. Kalp mührüyle açılan, animasyonu atlanabilen aşk mektubu.
3. Dokuz özgün mesajlı SVG lale; hareketli kelebekler, Canvas ateş böcekleri ve tamamlama sürprizi.
4. Sekiz keşfedilebilir yıldız ve tamamlandığında kalp takımyıldızı.
5. BÜŞRA akrostişi.
6. Matematiksel parçacık kalp; dokununca dağılır ve birleşir.
7. Tam final mektubu, gizli sürpriz ve bütün keşifleri sıfırlayan yeniden başlatma.

İleri ve geri geçişler, klavye erişimi, tercihe bağlı özgün ambient ses, hareketi azaltma ve cihaz performansına uyarlama dahildir. Ses başlangıçta kapalıdır; sonraki ziyaretlerde de kullanıcı eylemi beklenir. Yalnızca ses ve hareket tercihleri yerelde saklanır.

## Kişiselleştirme

Mektup, şiir, çiçek/yıldız mesajları ve final içeriği [js/data/content.js](./js/data/content.js) dosyasındadır. Renkler [css/variables.css](./css/variables.css) üzerinden yönetilir. İlişki tarihi, fotoğraflar ve gerçek özel anılar eklenmemiştir.

## GitHub Pages

[Yayın kılavuzunu](./docs/DEPLOYMENT.md) izleyin. Depo adı `senin-icin-busra`; kaynak `main` dalının `/ (root)` klasörü olmalıdır. Tüm varlıklar göreli yollarla yüklenir. `.nojekyll` dahil edilmiştir.

GitHub Pages giriş adresi: `https://ahmetkaantanir.github.io/senin-icin-busra/`. Hesabın mevcut kullanıcı sitesi alan adı nedeniyle GitHub bu adresi otomatik olarak `https://ahmetkaan.me/senin-icin-busra/` adresine yönlendirir. Projeye CNAME eklenmedi, yeni alan adı alınmadı ve kullanıcının diğer sitesi değiştirilmedi. Yayın ve HTTPS 28 Kasım 2026 tarihinde doğrulandı.

## Testler ve sınırlar

[Test raporu](./tests/REPORT.md), [49 maddelik kabul listesi](./tests/acceptance-tests.md) ve [manuel kontrol listesi](./tests/manual-checklist.md) doğrulanan ve bekleyen kontrolleri belirtir. Tarayıcı konsolunda otomatik testleri yeniden çalıştırmak için:

```js
await (await import('./tests/acceptance.js')).runAcceptance()
```

Canvas desteği yoksa statik SVG kalp gösterilir. LocalStorage ve ses hataları hikâyeyi engellemez. Sistem fontları kullanılır, üçüncü taraf görsel/ses/font indirilmez. Tüm görseller kodla oluşturulur. Tam çevrimdışı çalışma garanti edilmez. Gerçek iPhone/Safari ve Lighthouse sonuçları ayrıca ölçülmelidir.

GitHub Pages herkese açık bir statik yayındır. `noindex` erişim kontrolü sağlamaz; bu projeye gizli kişisel bilgi veya kimlik bilgisi koymayın. Analitik, takip ve izin isteyen API kullanılmaz.
