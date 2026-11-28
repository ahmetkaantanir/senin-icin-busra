# Senin İçin, Büşra ♡ — V2.0

Ahmet Kaan’dan Büşra’ya; sarı ve beyaz laleler, mektuplar ve yıldızlarla anlatılan 10 bölümlük Türkçe bir dijital masal. HTML5, CSS, modüler Vanilla JavaScript, SVG, Canvas 2D ve özgün Web Audio sesleri kullanır. Backend, framework, paket kurulumu veya derleme gerektirmez.

## Yerel önizleme

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ./tools/serve.ps1
```

[Yerel deneyimi açın](http://localhost:8000/senin-icin-busra/). VS Code içindeki **Preview romantic experience** görevi de aynı sunucuyu başlatır. ES Modules nedeniyle dosyayı çift tıklayarak açmayın. Sunucuyu Ctrl+C ile durdurun.

## 10 bölüm

1. Sinematik giriş.
2. Altı sayfalık aşk mektubu; her sayfada yeniden yazım, tümünü okuma ve metin indirme.
3. On sayfalık masal; her sayfada yeniden yazım ve yazıyı hemen gösterme.
4. 24 lalenin bulunduğu ana bahçe.
5. Altı kelebeğin taşıdığı mektuplar.
6. Tekrar etmeden çekilen 100 sevgi notu.
7. 13 yıldız ve kalp takımyıldızı.
8. BÜŞRA akrostişi.
9. Geleceğe yazılan altı mektup.
10. Parçacık dönüşümleri, uzun final mektubu ve yeniden başlatma.

Kullanıcının son isteğiyle önceki 5, 6, 7, 9, 12 ve 15. bölümler akıştan ve menüden kaldırıldı. Keşifler geçişi kilitlemez. Ana mektup ve masalda ileri/geri çevrilen her sayfa yeniden yazılır; önceki yazım iptal edilir. Hareket azaltıldığında yazılar doğrudan görünür. Eski kayıtlar bölüm adlarıyla yeni sıraya taşınır.

## İçerik ve kişiselleştirme

Ana giriş noktası [content.js](./js/data/content.js); V2 ana mektup, masal, çiçekler ve sürprizler [world.js](./js/data/world.js), duygu/gelecek mektupları [letters.js](./js/data/letters.js), 100 not [love-reasons.js](./js/data/love-reasons.js) içindedir. Renkler [variables.css](./css/variables.css), V2 görsel düzeni [world.css](./css/world.css) üzerinden yönetilir.

Gerçek ilişki tarihleri, özel fotoğraflar ve bilinmeyen anılar eklenmemiştir. Masal kurmacadır; gelecek metinleri dilek olarak yazılmıştır. Sistem fontları, kodla çizilen görseller ve özgün sentezlenmiş sesler kullanılır; eksik harici ses veya görsel dosyası yoktur.

## Yerel kayıt ve erişilebilirlik

Ses her açılışta kapalıdır ve yalnızca kullanıcı eylemiyle başlayabilir. Müzik kutusu sesi açar/kapatır. Hareket azaltma, klavye erişimi, görünür odak, güvenli alan boşlukları ve Canvas alternatifi bulunur. Arka plandaki sayfada animasyonlar ve ses duraklar.

Ses/hareket tercihleri ve keşif kimlikleri yalnızca tarayıcının LocalStorage alanına kaydedilir. Son bölüm, yıldızlar, çiçekler, kelebekler ve çekilen notlar bir sonraki ziyarette korunur. **Kaldığın bölümden devam et** son bölümü açar. Depolama kapalıysa deneyim bellekle devam eder. Yeniden başlatma keşifleri sıfırlar; ses/hareket tercihlerini korur.

## GitHub Pages

1. Proje dosyalarını `senin-icin-busra` deposuna yükleyin; kökteki `.nojekyll` dosyasını koruyun.
2. GitHub → Settings → Pages → Deploy from a branch seçin.
3. `main` dalı ve `/ (root)` klasörünü seçin.
4. Site `https://USERNAME.github.io/senin-icin-busra/` altında çalışır; özel alan adı gerekmez.

Tüm üretim yolları görelidir; sunucu yönlendirmesi gerekmez. Ayrıntılar [yayın kılavuzunda](./docs/DEPLOYMENT.md). Mevcut depo: [ahmetkaantanir/senin-icin-busra](https://github.com/ahmetkaantanir/senin-icin-busra). Önceki sürümün yayın adresi [ahmetkaan.me/senin-icin-busra](https://ahmetkaan.me/senin-icin-busra/). **Bu V2 geliştirmesi otomatik yayımlanmamıştır.**

GitHub Pages herkese açık statik yayındır; `noindex` erişim kontrolü değildir. Analitik, takip, özel izin isteyen API ve kimlik bilgisi yoktur. Tam çevrimdışı çalışma garanti edilmez.

## Testler

Yerel sayfanın geliştirici konsolunda:

```js
await (await import('./tests/acceptance.js')).runAcceptance()
await (await import('./tests/layout.js')).inspectLayouts()
```

Kabul testleri keşifleri sıfırlar ve bütün deneyimi dolaşır; kişisel ilerlemeyi korumak için ayrı bir tarayıcı profili kullanın. Güncel sonuçlar ve doğrulama sınırları [test raporunda](./tests/REPORT.md), kapsam eşlemesi [V2 gereksinimlerinde](./docs/V2-REQUIREMENTS.md) bulunur. Gerçek iPhone/Safari, Android dokunmatik kullanım, ekran okuyucu ve Lighthouse ayrı doğrulanmalıdır.
