# V2 test raporu

## Güncel revizyon — 10 bölüm

Kullanıcının son isteğiyle eski 5, 6, 7, 9, 12 ve 15. bölümler akıştan ve menüden çıkarıldı. Önceki 16 bölüm/427 kontrol sonuçları aşağıda tarihsel kayıt olarak durur.

- [Güncel kabul paketi](./revised-acceptance.js): **107 kontrol geçti**. On bölüm, ileri/geri geçiş, final kilidi, 24 lale, 13 yıldız, 100 not, gelecek mektupları, yeniden başlatma ve eski/yeni kayıt eşlemesi sınandı.
- Ana mektubun altı ve masalın on sayfasında boş başlangıç, motor callback’i ile kademeli yazım ve anında tamamlama doğrulandı. İleri/geri ve hızlı geçişler eski yazımı iptal ediyor; sahne çıkışında yazım abonelikleri temizleniyor.
- 320, 390, 768 ve 1440 px üzerinde onar bölüm: **40 düzen kontrolü geçti**. Yatay taşma veya 44 px altı görünür sahne düğmesi bulunmadı.
- Azaltılmış harekette yazılar anında tamamlanıyor; mektup kâğıdının ölçek animasyonu da devre dışı bırakıldı.
- Bu revizyon yayımlanmadı. Fiziksel telefon/Safari doğrulaması yapılmadı.

## Önceki V2 doğrulaması

Tarih: 28 Kasım 2026. Kaynaklar yerel PowerShell HTTP sunucusunda, GitHub Pages proje yolu ile test edildi: `http://localhost:8000/senin-icin-busra/`. Entegre Chromium tarayıcı kullanıldı. V1 raporunun yerine geçer.

## Gerçekleştirilen kontroller

- V2 kabul paketi: son turda **427 kontrol geçti**; içerik uzunluğu, tüm 16 bölüm, 24 çiçek, 13 yıldız, ileri/geri, hızlı geçiş, imza/ay/masal sürprizi, buket Canvas PNG verisi, sekiz duygu/altı gelecek mektubu, 100 notun tekrarsız çekilmesi, tüm yeniden başlatma ve callback temizliği dahil. Önceki iki tur 426 kontrol içeriyordu; kayıtlı ilerleme doğrulaması eklendi.
- 320, 390, 768 ve 1440 piksel: 16 bölüm × 4 genişlik = **64 düzen kontrolü**. Test çağrısında yatay taşma ve 44 px altındaki görünür sahne düğmeleri bulunmadı.
- 320 px genişlikte **gerçek Playwright pointer tıklamaları**: ana bahçedeki bütün 24 lale ve 13 yıldız keşfedildi. İki özel lalenin modalı kapatılıp akış sürdürüldü.
- **Gerçek klavye**: bölüm menüsünden duygu mektuplarına Enter ile geçildi; ilk mektup Enter ile açıldı ve odak okuma alanına taşındı.
- PNG: Canvas `toBlob()` ile `image/png` türünde, 1000 bayttan büyük gerçek görüntü üretildi. İndirme düğmesi çalıştırıldı, Blob URL ve download bağlantısı oluşturuldu, başarı durumu görüntülendi.
- LocalStorage erişim/yazma istisnası ve AudioContext oluşturma hatası güvenle karşılandı.
- Yenileme sonrası 24 çiçek, 13 yıldız, okunan kavanoz notları ve kaldığı bölüm cihaz kaydından geri yüklendi. Kaldığı yerden devam etme kontrolü çalıştı.
- Sistem `prefers-reduced-motion: reduce` emülasyonunda hareket tercihi etkin, motor durmuş, giriş sinematiği atlanmış ve ses bağlamı henüz oluşturulmamıştı. Gerçek ses düğmesine tıklama AudioContext’i `running` durumuna getirdi; ikinci tıklama susturdu.
- Hareket açıkken final Canvas üzerinde AHMET KAAN → BÜŞRA → heart → infinity sırası izlendi. Ana kalp 3,5 saniyelik motor çalışmasında birleşti. Kalp sahnesinde iki motor aboneliği vardı; çıkıştan sonra yalnızca ortak atmosfer aboneliği kaldı.
- Yerel tarayıcıda kalp sahnesinde 179 requestAnimationFrame aralığı ortalama **6,94 ms** ölçüldü. Bu değer bu bilgisayarın/entegre tarayıcının kısa ölçümüdür; fiziksel telefon, Lighthouse sonucu veya garantili FPS değildir.
- Editör sorun taraması: hata bildirilmedi. Tarayıcı başlangıç ve sahne turlarında uygulama hatası gözlenmedi.
- Canvas bağlamı yokmuş gibi davranan gerçek tarayıcı kontrolünde kalp SVG alternatifine geçti. Buket SVG alternatifi göründü, lale sayısı 6 olarak güncellendi ve desteklenmeyen PNG indirme düğmesi açıklamayla devre dışı kaldı.

## Doğrulama sınırları

- Entegre tarayıcı `download` olayını test aracına iletmedi; işletim sistemi indirme klasörüne dosya yazılması **doğrulanmadı**. Uygulama standart Blob URL + HTML download bağlantısı kullanır; iOS indirme/paylaşma davranışı ayrıca denenmelidir.
- Gerçek iPhone/Safari, Android, fiziksel dokunmatik ekran, ekran okuyucu ve Lighthouse çalıştırılmadı. Emüle edilen genişlikler gerçek cihaz performansı sayılmaz.
- DevTools/entegre tarayıcı ile alınan ekran görüntülerinde viewport ölçekleme kaynaklı döşeme artefaktları görüldü. Düzen kontrolleri ekran görüntüsüne değil DOM boyutlarına ve gerçek pointer etkileşimlerine dayanır.
- Yayın yapılmadı; mevcut canlı sürüm bu yerel değişiklikleri içermez.

## Yeniden çalıştırma

[v2-acceptance.js](./v2-acceptance.js) davranış testlerini, [math.test.js](./math.test.js) parametrik matematiği, [state.test.js](./state.test.js) benzersiz keşifleri sınar. [acceptance.js](./acceptance.js) ve [layout.js](./layout.js) eski konsol girişlerini V2 testlerine yönlendirir.

Testler ilerlemeyi sıfırlar. Testten sonra gerçek deneyim için sayfayı yenileyin. Sistem hareket azaltma tercihini ve sesin kullanıcı eylemi olmadan başlamamasını ayrıca kontrol edin.
